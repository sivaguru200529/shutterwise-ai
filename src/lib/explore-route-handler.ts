import { Buffer } from "node:buffer";
import type {
  ExplorePhotoErrorCode,
  ExplorePhotoErrorResponse,
  ExplorePhotoResponseBody,
} from "../types/explore";
import {
  ExploreRequestValidationError,
  MAX_EXPLORE_REQUEST_BYTES,
  validateExplorePhotoRequestBody,
} from "./explore-validation";
import {
  acquireExploreInFlightLock,
  checkExploreRateLimit,
  defaultExploreLimiterState,
  getCachedExploreResponse,
  setCachedExploreResponse,
  type ExploreLimiterState,
} from "./explore-rate-limiter";
import { ExploreAiResponseValidationError } from "./explore-schema";
import {
  EXPLORE_PRIVACY_DISCLOSURE,
  ExploreVisionConfigError,
  analyzePhotographWithGroqVision,
  extractRetryAfterSeconds,
  getExploreVisionConfig,
  isVisionAbortError,
  isVisionAuthOrPermissionError,
  isVisionRateLimitError,
  isVisionTimeoutError,
  isVisionUnavailableError,
  sanitizeErrorForLog,
  type ExploreVisionEnv,
  type VisionCompletionClient,
} from "./explore-vision";

export interface ExploreRouteHandlerDeps {
  env?: ExploreVisionEnv;
  client?: VisionCompletionClient;
  limiterState?: ExploreLimiterState;
  timeoutMs?: number;
  disableCache?: boolean;
  logger?: {
    info: (message: string) => void;
    error: (message: string) => void;
  };
}

function jsonResponse(
  payload: ExplorePhotoResponseBody | ExplorePhotoErrorResponse,
  status: number,
  extraHeaders?: Record<string, string>
): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store, max-age=0",
      ...extraHeaders,
    },
  });
}

function errorJson(
  error: string,
  code: ExplorePhotoErrorCode,
  status: number,
  retryAfterSeconds?: number
): Response {
  const payload: ExplorePhotoErrorResponse = {
    error,
    code,
    ...(retryAfterSeconds !== undefined ? { retryAfterSeconds } : {}),
  };
  const headers: Record<string, string> | undefined =
    retryAfterSeconds !== undefined
      ? { "Retry-After": String(retryAfterSeconds) }
      : undefined;

  return jsonResponse(payload, status, headers);
}

/**
 * Creates the POST /api/explore-photo route handler with dependency-injectable boundaries
 * so tests can mock the Groq client, env configuration, and rate-limiter cleanly with zero live API calls.
 */
export function createExplorePhotoPostHandler(deps: ExploreRouteHandlerDeps = {}) {
  const limiterState = deps.limiterState ?? defaultExploreLimiterState;
  const logger = deps.logger ?? {
    info: (msg: string) => console.log(msg),
    error: (msg: string) => console.error(msg),
  };

  return async function handleExplorePhotoPost(req: Request): Promise<Response> {
    const startTime = Date.now();
    let releaseLock: (() => void) | undefined;

    try {
      // 1. Validate HTTP method explicitly
      if (req.method !== "POST") {
        return errorJson(
          "Method Not Allowed. Use POST for photograph exploration.",
          "INVALID_REQUEST",
          405,
          undefined
        );
      }

      // 2. Validate Content-Type header strictly
      const contentType = req.headers.get("content-type")?.toLowerCase() ?? "";
      if (!contentType.includes("application/json")) {
        return errorJson(
          "Unsupported Content-Type. Expected application/json.",
          "UNSUPPORTED_MEDIA_TYPE",
          415
        );
      }

      // 3. Conservative IP-based sliding-window protection
      const clientIp =
        req.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
        req.headers.get("x-real-ip")?.trim() ||
        "127.0.0.1";

      const rateLimit = checkExploreRateLimit(clientIp, limiterState);
      if (!rateLimit.success) {
        return errorJson(
          `Vision exploration rate limit reached. Please wait ${rateLimit.retryAfterSeconds} seconds before submitting another photograph.`,
          "RATE_LIMITED",
          429,
          rateLimit.retryAfterSeconds
        );
      }

      // 4. Reject oversized requests using declared Content-Length before reading body
      const declaredLengthHeader = req.headers.get("content-length");
      if (declaredLengthHeader) {
        const parsedLen = Number.parseInt(declaredLengthHeader, 10);
        if (Number.isFinite(parsedLen) && parsedLen > MAX_EXPLORE_REQUEST_BYTES) {
          return errorJson(
            "Request body exceeds the 2 MB serverless payload limit. Please re-encode or upload a smaller photograph.",
            "PAYLOAD_TOO_LARGE",
            413
          );
        }
      }

      // 5. Read raw text & verify true byte length (covers chunked transfer without Content-Length)
      let rawBodyText: string;
      try {
        rawBodyText = await req.text();
      } catch {
        return errorJson("Unable to read request body.", "INVALID_REQUEST", 400);
      }

      if (Buffer.byteLength(rawBodyText, "utf8") > MAX_EXPLORE_REQUEST_BYTES) {
        return errorJson(
          "Request body exceeds the 2 MB serverless payload limit.",
          "PAYLOAD_TOO_LARGE",
          413
        );
      }

      if (rawBodyText.trim().length === 0) {
        return errorJson("Request body must not be empty.", "INVALID_REQUEST", 400);
      }

      // 6. Parse JSON safely
      let parsedBody: unknown;
      try {
        parsedBody = JSON.parse(rawBodyText);
      } catch {
        return errorJson("Invalid JSON in request body.", "INVALID_REQUEST", 400);
      }

      // 7. Strict server-side image, EXIF, and metric validation
      const validatedPayload = validateExplorePhotoRequestBody(parsedBody);

      // 8. Verify API key & vision model configuration BEFORE making any provider call
      getExploreVisionConfig(deps.env ?? process.env);

      // 9. Prevent concurrent duplicate requests for the same photograph from firing extra calls
      const lockKey = `${clientIp}:${validatedPayload.fingerprint}`;
      const lock = acquireExploreInFlightLock(lockKey, limiterState);
      if (!lock.acquired) {
        return errorJson(
          "This photograph is already being analyzed. Please wait for the active request to finish.",
          "DUPLICATE_IN_FLIGHT",
          409
        );
      }
      releaseLock = lock.release;

      // 10. Short-TTL recent result cache prevents duplicate re-submissions from consuming quota
      if (!deps.disableCache) {
        const cached = getCachedExploreResponse(
          validatedPayload.fingerprint,
          limiterState
        );
        if (cached) {
          logger.info(
            `[ShutterWise /api/explore-photo] Served short-lived cached analysis (digest=${validatedPayload.fingerprint})`
          );
          return jsonResponse(cached, 200);
        }
      }

      // 11. Dispatch ONE consolidated vision completion (maxRetries: 0, no image retention)
      const result = await analyzePhotographWithGroqVision(validatedPayload, {
        client: deps.client,
        env: deps.env,
        timeoutMs: deps.timeoutMs,
        signal: req.signal,
      });

      const responseBody: ExplorePhotoResponseBody = {
        model: result.model,
        analyzedAt: new Date().toISOString(),
        singleRequestConsolidated: true,
        categories: result.categories,
        privacyDisclosure: EXPLORE_PRIVACY_DISCLOSURE,
      };

      if (!deps.disableCache) {
        setCachedExploreResponse(
          validatedPayload.fingerprint,
          responseBody,
          limiterState
        );
      }

      const durationMs = Date.now() - startTime;
      logger.info(
        `[ShutterWise /api/explore-photo] Success (${durationMs}ms, model=${result.model}, digest=${validatedPayload.fingerprint})`
      );

      return jsonResponse(responseBody, 200);
    } catch (error: unknown) {
      const durationMs = Date.now() - startTime;

      if (error instanceof ExploreRequestValidationError) {
        return errorJson(error.message, error.code, error.status);
      }

      if (error instanceof ExploreVisionConfigError) {
        logger.error(
          `[ShutterWise /api/explore-photo error] (${durationMs}ms, code=CONFIG_MISSING): ${sanitizeErrorForLog(error)}`
        );
        return errorJson(
          "Vision analysis service is not fully configured on the server. Please configure GROQ_API_KEY and GROQ_VISION_MODEL.",
          "CONFIG_MISSING",
          503
        );
      }

      if (req.signal?.aborted || isVisionAbortError(error)) {
        logger.info(
          `[ShutterWise /api/explore-photo] Client cancelled request after ${durationMs}ms`
        );
        return new Response(null, { status: 499 });
      }

      if (error instanceof ExploreAiResponseValidationError) {
        logger.error(
          `[ShutterWise /api/explore-photo error] (${durationMs}ms, code=INVALID_AI_RESPONSE): ${sanitizeErrorForLog(error)}`
        );
        return errorJson(
          "The vision model returned an incomplete or improperly structured response. Please try again shortly without altering the photograph.",
          "INVALID_AI_RESPONSE",
          502
        );
      }

      if (isVisionTimeoutError(error)) {
        logger.error(
          `[ShutterWise /api/explore-photo error] (${durationMs}ms, code=GATEWAY_TIMEOUT): timed out`
        );
        return errorJson(
          "The AI vision service timed out before completing analysis. Please retry manually in a moment.",
          "GATEWAY_TIMEOUT",
          504
        );
      }

      if (isVisionRateLimitError(error)) {
        const retryAfter = extractRetryAfterSeconds(error);
        logger.error(
          `[ShutterWise /api/explore-photo error] (${durationMs}ms, code=RATE_LIMITED): upstream 429`
        );
        return errorJson(
          retryAfter
            ? `Groq vision rate limit reached. Please retry after ${retryAfter} seconds.`
            : "Groq vision rate limit reached. Please wait a brief moment before retrying manually.",
          "RATE_LIMITED",
          429,
          retryAfter
        );
      }

      if (isVisionAuthOrPermissionError(error)) {
        logger.error(
          `[ShutterWise /api/explore-photo error] (${durationMs}ms, code=PROVIDER_AUTH_ERROR): upstream auth/permission failure`
        );
        return errorJson(
          "AI vision provider rejected server credentials or model permission. Please check server API key and GROQ_VISION_MODEL settings.",
          "PROVIDER_AUTH_ERROR",
          502
        );
      }

      if (isVisionUnavailableError(error)) {
        logger.error(
          `[ShutterWise /api/explore-photo error] (${durationMs}ms, code=PROVIDER_UNAVAILABLE): ${sanitizeErrorForLog(error)}`
        );
        return errorJson(
          "The AI vision service is temporarily unavailable. Please try again manually shortly.",
          "PROVIDER_UNAVAILABLE",
          503
        );
      }

      logger.error(
        `[ShutterWise /api/explore-photo error] (${durationMs}ms, code=SERVER_ERROR): ${sanitizeErrorForLog(error)}`
      );
      return errorJson(
        "An unexpected server error occurred while exploring the photograph.",
        "SERVER_ERROR",
        500
      );
    } finally {
      if (releaseLock) {
        releaseLock();
      }
    }
  };
}
