import Groq from "groq-sdk";
import type {
  ExplorePhotoCategoriesResult,
  ExplorePhotoErrorCode,
  ValidatedExplorePhotoPayload,
} from "../types/explore";
import {
  EXPLORE_PHOTO_SYSTEM_PROMPT,
  buildConsolidatedExploreUserPrompt,
} from "./explore-prompts";
import {
  ExploreAiResponseValidationError,
  parseAndValidateExploreVisionResponse,
} from "./explore-schema";

/** Timeout ceiling (35s) sized conservatively inside Vercel Hobby 60s function cap */
export const EXPLORE_VISION_TIMEOUT_MS = 35_000;

/** Max completion tokens bounding all six structured categories cleanly */
export const EXPLORE_VISION_MAX_COMPLETION_TOKENS = 2600;

/** Publicly documented disclosure returned cleanly with every server-processed analysis */
export const EXPLORE_PRIVACY_DISCLOSURE =
  "Only your locally resized, EXIF-stripped JPEG copy and non-identifying tonal telemetry were sent transiently to Groq for this single educational analysis. Photographs are not persisted on ShutterWise AI servers.";

export interface VisionCompletionCreateParams {
  model: string;
  messages: Groq.Chat.ChatCompletionMessageParam[];
  response_format: { type: "json_object" };
  temperature?: number;
  max_completion_tokens?: number;
}

export interface VisionCompletionClient {
  chat: {
    completions: {
      create(
        body: VisionCompletionCreateParams,
        options?: { signal?: AbortSignal }
      ): Promise<{
        choices?: Array<{
          message?: {
            content?: string | null;
          };
        }>;
      }>;
    };
  };
}

export class ExploreVisionConfigError extends Error {
  readonly code: ExplorePhotoErrorCode = "CONFIG_MISSING";

  constructor(message: string) {
    super(message);
    this.name = "ExploreVisionConfigError";
  }
}

export interface ExploreVisionEnv {
  GROQ_API_KEY?: string;
  GROQ_VISION_MODEL?: string;
  [key: string]: string | undefined;
}

export function getExploreVisionConfig(env: ExploreVisionEnv = process.env): {
  apiKey: string;
  model: string;
} {
  const apiKey = typeof env.GROQ_API_KEY === "string" ? env.GROQ_API_KEY.trim() : "";
  if (!apiKey) {
    throw new ExploreVisionConfigError(
      "Server AI vision service is missing GROQ_API_KEY configuration."
    );
  }

  const model =
    typeof env.GROQ_VISION_MODEL === "string" ? env.GROQ_VISION_MODEL.trim() : "";
  if (!model) {
    throw new ExploreVisionConfigError(
      "Server AI vision service is missing GROQ_VISION_MODEL configuration."
    );
  }

  return { apiKey, model };
}

function extractNumericErrorStatus(error: unknown): number | null {
  if (typeof error === "object" && error !== null && "status" in error) {
    const status = (error as { status?: unknown }).status;
    if (typeof status === "number" && Number.isFinite(status)) {
      return status;
    }
  }
  return null;
}

export function extractRetryAfterSeconds(error: unknown): number | undefined {
  if (typeof error === "object" && error !== null && "headers" in error) {
    const headers = (error as { headers?: unknown }).headers;
    if (headers && typeof (headers as Headers).get === "function") {
      const raw = (headers as Headers).get("retry-after");
      if (raw) {
        const parsed = Number(raw);
        if (Number.isFinite(parsed) && parsed > 0 && parsed <= 3600) {
          return Math.ceil(parsed);
        }
      }
    }
  }
  return undefined;
}

export function isVisionAbortError(error: unknown): boolean {
  if (!error) return false;
  if (error instanceof Groq.APIUserAbortError) return true;
  const name = error instanceof Error ? error.name : "";
  const msg = error instanceof Error ? error.message : String(error);
  return (
    name === "AbortError" ||
    msg.includes("CLIENT_ABORTED") ||
    msg.includes("Request was aborted")
  );
}

export function isVisionTimeoutError(error: unknown): boolean {
  if (!error || isVisionAbortError(error)) return false;
  if (error instanceof Groq.APIConnectionTimeoutError) return true;
  const msg = (error instanceof Error ? error.message : String(error)).toLowerCase();
  return (
    msg.includes("gateway_timeout") ||
    msg.includes("etimedout") ||
    msg.includes("timed out") ||
    msg.includes("timeout")
  );
}

export function isVisionRateLimitError(error: unknown): boolean {
  if (!error) return false;
  if (error instanceof Groq.RateLimitError) return true;
  if (extractNumericErrorStatus(error) === 429) return true;
  const msg = (error instanceof Error ? error.message : String(error)).toLowerCase();
  return msg.includes("429") || msg.includes("rate_limit");
}

export function isVisionAuthOrPermissionError(error: unknown): boolean {
  if (!error) return false;
  if (error instanceof Groq.AuthenticationError) return true;
  if (error instanceof Groq.PermissionDeniedError) return true;
  const status = extractNumericErrorStatus(error);
  if (status === 401 || status === 403) return true;
  const msg = (error instanceof Error ? error.message : String(error)).toLowerCase();
  return (
    msg.includes("invalid_api_key") ||
    msg.includes("invalid api key") ||
    msg.includes("unauthorized") ||
    msg.includes("permission")
  );
}

export function isVisionUnavailableError(error: unknown): boolean {
  if (!error) return false;
  if (
    error instanceof Groq.InternalServerError ||
    error instanceof Groq.APIConnectionError
  ) {
    return true;
  }
  const status = extractNumericErrorStatus(error);
  if (status !== null && status >= 500 && status < 600) return true;
  const msg = (error instanceof Error ? error.message : String(error)).toLowerCase();
  return (
    msg.includes("service unavailable") ||
    msg.includes("connection error") ||
    msg.includes("fetch failed") ||
    msg.includes("bad gateway")
  );
}

/**
 * Strips any potential data URLs, raw base64 chunks, or API key prefixes from diagnostic logs.
 */
export function sanitizeErrorForLog(error: unknown): string {
  const raw = error instanceof Error ? `${error.name}: ${error.message}` : String(error);
  return raw
    .replace(/data:image\/[a-z0-9.+-]+;base64,[A-Za-z0-9+/=]+/gi, "[REDACTED_IMAGE_DATA_URL]")
    .replace(/gsk_[A-Za-z0-9_-]{8,}/gi, "[REDACTED_API_KEY]")
    .replace(/[A-Za-z0-9+/]{80,}={0,2}/g, "[REDACTED_BASE64]")
    .slice(0, 220);
}

export function createGroqVisionSdkClient(
  apiKey: string,
  timeoutMs = EXPLORE_VISION_TIMEOUT_MS
): Groq {
  return new Groq({
    apiKey,
    timeout: timeoutMs,
    maxRetries: 0, // Strictly zero automatic retries to protect free-tier limits
  });
}

/**
 * Dispatches ONE consolidated multimodal request covering all 6 educational photography categories.
 * Enforces maxRetries: 0 on real Groq clients so free-tier quota is never spent via automatic retries.
 */
export async function analyzePhotographWithGroqVision(
  payload: ValidatedExplorePhotoPayload,
  options: {
    client?: VisionCompletionClient;
    env?: ExploreVisionEnv;
    timeoutMs?: number;
    signal?: AbortSignal;
  } = {}
): Promise<{
  model: string;
  categories: ExplorePhotoCategoriesResult;
}> {
  const config = getExploreVisionConfig(options.env);
  const timeoutMs = options.timeoutMs ?? EXPLORE_VISION_TIMEOUT_MS;

  const client: VisionCompletionClient =
    options.client ?? createGroqVisionSdkClient(config.apiKey, timeoutMs);

  const userPrompt = buildConsolidatedExploreUserPrompt(payload);

  // Compose combined timeout + client disconnect abort signal cleanly
  const timeoutController = new AbortController();
  let timeoutId: ReturnType<typeof setTimeout> | undefined;
  let onParentAbort: (() => void) | undefined;

  const raceCancellationPromise = new Promise<never>((_resolve, reject) => {
    timeoutId = setTimeout(() => {
      timeoutController.abort(new Error("GATEWAY_TIMEOUT"));
      reject(new Error("GATEWAY_TIMEOUT: AI vision request timed out."));
    }, timeoutMs);

    onParentAbort = () => {
      timeoutController.abort(new Error("CLIENT_ABORTED"));
      reject(new Error("CLIENT_ABORTED: Photograph exploration request cancelled."));
    };

    if (options.signal) {
      if (options.signal.aborted) {
        onParentAbort();
      } else {
        options.signal.addEventListener("abort", onParentAbort, { once: true });
      }
    }
  });

  try {
    const completion = await Promise.race([
      client.chat.completions.create(
        {
          model: config.model,
          messages: [
            {
              role: "system",
              content: EXPLORE_PHOTO_SYSTEM_PROMPT,
            },
            {
              role: "user",
              content: [
                {
                  type: "text",
                  text: userPrompt,
                },
                {
                  type: "image_url",
                  image_url: {
                    url: payload.optimizedImage.dataUrl,
                    detail: "auto",
                  },
                },
              ],
            },
          ],
          response_format: { type: "json_object" },
          temperature: 0.3,
          max_completion_tokens: EXPLORE_VISION_MAX_COMPLETION_TOKENS,
        },
        {
          signal: timeoutController.signal,
        }
      ),
      raceCancellationPromise,
    ]);

    const rawText = completion.choices?.[0]?.message?.content;
    if (typeof rawText !== "string" || rawText.trim().length === 0) {
      throw new ExploreAiResponseValidationError(
        "Vision model returned an empty completion content."
      );
    }

    const categories = parseAndValidateExploreVisionResponse(rawText);
    return {
      model: config.model,
      categories,
    };
  } catch (error) {
    if (options.signal?.aborted || isVisionAbortError(error)) {
      throw new Error("CLIENT_ABORTED: Photograph exploration request cancelled.");
    }
    if (timeoutController.signal.aborted || isVisionTimeoutError(error)) {
      throw new Error("GATEWAY_TIMEOUT: AI vision request timed out.");
    }
    throw error;
  } finally {
    if (timeoutId !== undefined) {
      clearTimeout(timeoutId);
    }
    if (options.signal && onParentAbort) {
      options.signal.removeEventListener("abort", onParentAbort);
    }
  }
}
