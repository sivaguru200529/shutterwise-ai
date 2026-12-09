import type {
  ExplorePhotoCategoriesResult,
  ExplorePhotoErrorCode,
  ExplorePhotoRequestBody,
  ExplorePhotoResponseBody,
  LocalPhotoAnalysisSession,
} from "../types/explore";
import {
  isPlainRecord,
  parseAndValidateExploreVisionResponse,
} from "./explore-schema";

/** Client fetch timeout slightly above backend 35s cap to tolerate cold-start setup cleanly */
export const EXPLORE_CLIENT_FETCH_TIMEOUT_MS = 45_000;

export type ExploreClientErrorKind =
  | ExplorePhotoErrorCode
  | "NETWORK_ERROR"
  | "UNEXPECTED_ERROR";

export interface ExploreUiError {
  kind: ExploreClientErrorKind;
  statusCode?: number;
  title: string;
  message: string;
  retryable: boolean;
  retryAfterSeconds?: number;
}

export class ExploreClientRequestError extends Error {
  readonly uiError: ExploreUiError;

  constructor(uiError: ExploreUiError) {
    super(uiError.message);
    this.name = "ExploreClientRequestError";
    this.uiError = uiError;
  }
}

/**
 * Builds the exact validated payload expected by POST /api/explore-photo
 * strictly from Milestone 2 local outputs (never sending the original uploaded file).
 */
export function buildExplorePhotoRequestBody(
  session: LocalPhotoAnalysisSession
): ExplorePhotoRequestBody {
  return {
    optimizedImage: {
      dataUrl: session.optimizedAiImage.dataUrl,
      mimeType: session.optimizedAiImage.mimeType,
      width: session.optimizedAiImage.width,
      height: session.optimizedAiImage.height,
      byteSize: session.optimizedAiImage.byteSize,
      strippedMetadata: session.optimizedAiImage.strippedMetadata,
    },
    exif: session.exif,
    metrics: {
      originalWidth: session.metrics.originalWidth,
      originalHeight: session.metrics.originalHeight,
      aspectRatioLabel: session.metrics.aspectRatioLabel,
      analyzedWidth: session.metrics.analyzedWidth,
      analyzedHeight: session.metrics.analyzedHeight,
      opaquePixelCount: session.metrics.opaquePixelCount,
      transparentPixelCount: session.metrics.transparentPixelCount,
      transparentPixelPct: session.metrics.transparentPixelPct,
      meanLuminance: session.metrics.meanLuminance,
      shadowDistributionPct: session.metrics.shadowDistributionPct,
      midtoneDistributionPct: session.metrics.midtoneDistributionPct,
      highlightDistributionPct: session.metrics.highlightDistributionPct,
      nearBlackPixelPct: session.metrics.nearBlackPixelPct,
      nearWhitePixelPct: session.metrics.nearWhitePixelPct,
      histogram: {
        red: session.metrics.histogram.red,
        green: session.metrics.histogram.green,
        blue: session.metrics.histogram.blue,
        luminance: session.metrics.histogram.luminance,
        analyzedOpaquePixels: session.metrics.histogram.analyzedOpaquePixels,
      },
      edgeContrastHeuristic: {
        score: session.metrics.edgeContrastHeuristic.score,
        label: session.metrics.edgeContrastHeuristic.label,
      },
    },
  };
}

/**
 * Validates that the HTTP 200 payload returned by POST /api/explore-photo strictly
 * matches ExplorePhotoResponseBody across all six required educational categories.
 */
export function validateExplorePhotoResponseBody(
  rawBody: unknown
): ExplorePhotoResponseBody {
  if (!isPlainRecord(rawBody)) {
    throw new ExploreClientRequestError({
      kind: "INVALID_AI_RESPONSE",
      title: "Invalid analysis response",
      message: "The server returned an unexpected response structure instead of structured photography insights.",
      retryable: true,
    });
  }

  const model = typeof rawBody.model === "string" ? rawBody.model.trim() : "";
  const analyzedAt =
    typeof rawBody.analyzedAt === "string" ? rawBody.analyzedAt.trim() : "";
  const privacyDisclosure =
    typeof rawBody.privacyDisclosure === "string" && rawBody.privacyDisclosure.trim()
      ? rawBody.privacyDisclosure.trim()
      : "Optimized EXIF-stripped JPEG copy processed transiently by Groq without server image persistence.";

  if (!model || !analyzedAt || rawBody.singleRequestConsolidated !== true) {
    throw new ExploreClientRequestError({
      kind: "INVALID_AI_RESPONSE",
      title: "Incomplete analysis response",
      message: "The photography exploration response was missing required metadata. Please try again manually.",
      retryable: true,
    });
  }

  let validatedCategories: ExplorePhotoCategoriesResult;
  try {
    validatedCategories = parseAndValidateExploreVisionResponse(
      JSON.stringify(rawBody.categories)
    );
  } catch {
    throw new ExploreClientRequestError({
      kind: "INVALID_AI_RESPONSE",
      title: "Malformed category insights",
      message: "Some learning sections in the AI analysis were incomplete or formatted unexpectedly. Your photograph and local charts remain preserved—try again when ready.",
      retryable: true,
    });
  }

  return {
    model,
    analyzedAt,
    singleRequestConsolidated: true,
    categories: validatedCategories,
    privacyDisclosure,
  };
}

function mapHttpErrorToUiError(
  status: number,
  parsedBody: unknown,
  retryAfterHeader: string | null
): ExploreUiError {
  const bodyObj = isPlainRecord(parsedBody) ? parsedBody : {};
  const serverCode =
    typeof bodyObj.code === "string" ? (bodyObj.code as ExplorePhotoErrorCode) : undefined;
  const serverMessage =
    typeof bodyObj.error === "string" && bodyObj.error.trim().length > 0
      ? bodyObj.error.trim()
      : undefined;

  let retryAfterSeconds =
    typeof bodyObj.retryAfterSeconds === "number" &&
    Number.isFinite(bodyObj.retryAfterSeconds) &&
    bodyObj.retryAfterSeconds > 0
      ? Math.ceil(bodyObj.retryAfterSeconds)
      : undefined;

  if (!retryAfterSeconds && retryAfterHeader) {
    const parsedRetry = Number(retryAfterHeader);
    if (Number.isFinite(parsedRetry) && parsedRetry > 0) {
      retryAfterSeconds = Math.ceil(parsedRetry);
    }
  }

  switch (status) {
    case 400:
      return {
        kind: serverCode ?? "INVALID_REQUEST",
        statusCode: 400,
        title: "Photograph validation issue",
        message:
          serverMessage ??
          "The submitted image data or local telemetry could not be accepted. Try selecting the photograph again.",
        retryable: true,
      };
    case 409:
      return {
        kind: "DUPLICATE_IN_FLIGHT",
        statusCode: 409,
        title: "Analysis already running",
        message:
          "This photograph is currently being processed. Wait a moment for the active request to finish before requesting again.",
        retryable: false,
      };
    case 413:
      return {
        kind: "PAYLOAD_TOO_LARGE",
        statusCode: 413,
        title: "Optimized image too large",
        message:
          serverMessage ??
          "The compressed JPEG exceeded the serverless request-size budget. Try a lower-resolution or slightly smaller photograph.",
        retryable: false,
      };
    case 415:
      return {
        kind: "UNSUPPORTED_MEDIA_TYPE",
        statusCode: 415,
        title: "Unsupported image format",
        message:
          serverMessage ??
          "Only validated optimized JPEG payloads prepared by the browser inspector are supported.",
        retryable: false,
      };
    case 429:
      return {
        kind: "RATE_LIMITED",
        statusCode: 429,
        title: "Usage limit reached",
        message: retryAfterSeconds
          ? `Rate limit reached. Wait about ${retryAfterSeconds} seconds before retrying manually.`
          : "AI exploration usage limit reached. Please wait briefly before retrying manually.",
        retryable: true,
        retryAfterSeconds,
      };
    case 502:
      if (serverCode === "PROVIDER_AUTH_ERROR") {
        return {
          kind: "PROVIDER_AUTH_ERROR",
          statusCode: 502,
          title: "AI service configuration issue",
          message:
            "The AI vision service rejected server authentication or model access. Please verify server environment configuration.",
          retryable: false,
        };
      }
      return {
        kind: "INVALID_AI_RESPONSE",
        statusCode: 502,
        title: "Unexpected AI response format",
        message:
          "The vision model returned an incomplete learning structure. Your photograph and histograms are still intact—you can try again manually.",
        retryable: true,
      };
    case 503:
      if (serverCode === "CONFIG_MISSING") {
        return {
          kind: "CONFIG_MISSING",
          statusCode: 503,
          title: "AI vision feature not configured",
          message:
            "AI vision exploration is currently unconfigured on the server (missing API key or vision model). Local EXIF and histogram telemetry remain fully usable.",
          retryable: false,
        };
      }
      return {
        kind: "PROVIDER_UNAVAILABLE",
        statusCode: 503,
        title: "AI vision service temporarily unavailable",
        message:
          "The AI vision service could not be reached right now. Please try again manually in a moment.",
        retryable: true,
      };
    case 504:
      return {
        kind: "GATEWAY_TIMEOUT",
        statusCode: 504,
        title: "Analysis timed out",
        message:
          "The vision service took too long to respond and was stopped to avoid hanging. Wait a moment and try again manually.",
        retryable: true,
      };
    default:
      return {
        kind: serverCode ?? "SERVER_ERROR",
        statusCode: status,
        title: "Unexpected server error",
        message:
          "An unexpected error occurred while processing this exploration request. Your local photo telemetry remains available.",
        retryable: true,
      };
  }
}

export type FetchLike = (
  input: RequestInfo | URL,
  init?: RequestInit
) => Promise<Response>;

/**
 * Executes ONE consolidated POST /api/explore-photo call without automatic retries.
 * Supports explicit user AbortController cancellation and strict response schema validation.
 */
export async function requestExplorePhotoAnalysis(
  session: LocalPhotoAnalysisSession,
  options: {
    signal?: AbortSignal;
    fetchImpl?: FetchLike;
    timeoutMs?: number;
  } = {}
): Promise<ExplorePhotoResponseBody> {
  if (!session?.optimizedAiImage?.dataUrl || !session?.metrics) {
    throw new ExploreClientRequestError({
      kind: "INVALID_REQUEST",
      title: "Missing local photograph data",
      message: "Please select and inspect a valid photograph before requesting AI exploration.",
      retryable: false,
    });
  }

  const fetchFn: FetchLike =
    options.fetchImpl ??
    ((input, init) => {
      if (typeof fetch !== "function") {
        throw new Error("Fetch API is unavailable in this runtime.");
      }
      return fetch(input, init);
    });

  const timeoutMs = options.timeoutMs ?? EXPLORE_CLIENT_FETCH_TIMEOUT_MS;
  const controller = new AbortController();
  let timedOut = false;

  const timeoutId = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);

  const onCallerAbort = () => {
    controller.abort();
  };

  if (options.signal) {
    if (options.signal.aborted) {
      clearTimeout(timeoutId);
      throw new ExploreClientRequestError({
        kind: "CLIENT_ABORTED",
        title: "Analysis cancelled",
        message: "Photography analysis was cancelled.",
        retryable: true,
      });
    }
    options.signal.addEventListener("abort", onCallerAbort, { once: true });
  }

  try {
    const requestBody = buildExplorePhotoRequestBody(session);
    const response = await fetchFn("/api/explore-photo", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody),
      signal: controller.signal,
    });

    if (!response.ok) {
      let parsedErrBody: unknown = null;
      try {
        parsedErrBody = await response.json();
      } catch {
        parsedErrBody = null;
      }
      throw new ExploreClientRequestError(
        mapHttpErrorToUiError(
          response.status,
          parsedErrBody,
          response.headers.get("retry-after")
        )
      );
    }

    let parsedJson: unknown;
    try {
      parsedJson = await response.json();
    } catch {
      throw new ExploreClientRequestError({
        kind: "INVALID_AI_RESPONSE",
        statusCode: response.status,
        title: "Unreadable server response",
        message: "The server returned a non-JSON response. Please try again manually.",
        retryable: true,
      });
    }

    return validateExplorePhotoResponseBody(parsedJson);
  } catch (error: unknown) {
    if (error instanceof ExploreClientRequestError) {
      throw error;
    }

    if (options.signal?.aborted) {
      throw new ExploreClientRequestError({
        kind: "CLIENT_ABORTED",
        title: "Analysis cancelled",
        message: "Photography analysis was cancelled before completing.",
        retryable: true,
      });
    }

    if (timedOut) {
      throw new ExploreClientRequestError({
        kind: "GATEWAY_TIMEOUT",
        statusCode: 504,
        title: "Request timed out",
        message:
          "The exploration request took too long to finish cleanly. You can retry manually when ready.",
        retryable: true,
      });
    }

    const isAbortErr =
      error instanceof Error &&
      (error.name === "AbortError" || error.message.toLowerCase().includes("abort"));
    if (isAbortErr) {
      throw new ExploreClientRequestError({
        kind: "CLIENT_ABORTED",
        title: "Analysis cancelled",
        message: "Photography analysis was cancelled.",
        retryable: true,
      });
    }

    throw new ExploreClientRequestError({
      kind: "NETWORK_ERROR",
      title: "Network connection error",
      message:
        "Unable to connect to the exploration server. Check your network connection and retry manually.",
      retryable: true,
    });
  } finally {
    clearTimeout(timeoutId);
    if (options.signal) {
      options.signal.removeEventListener("abort", onCallerAbort);
    }
  }
}
