import type {
  ExploreCategoryKey,
  ExplorePhotoResponseBody,
  LocalPhotoAnalysisSession,
} from "../types/explore";
import {
  ExploreClientRequestError,
  requestExplorePhotoAnalysis,
  type ExploreUiError,
  type FetchLike,
} from "./explore-client";

export interface ExploreCategoryMeta {
  key: ExploreCategoryKey;
  number: number;
  label: string;
  shortLabel: string;
  subtitle: string;
}

export const EXPLORE_CATEGORY_LIST: readonly ExploreCategoryMeta[] = [
  {
    key: "exposureLight",
    number: 1,
    label: "Exposure & Light",
    shortLabel: "Exposure",
    subtitle: "Brightness distribution, tonal weight, shadows, highlights, and visual balance.",
  },
  {
    key: "cameraScience",
    number: 2,
    label: "Camera Science",
    shortLabel: "Camera Science",
    subtitle: "Depth of field, perspective cues, motion rendering, and confirmed EXIF settings.",
  },
  {
    key: "composition",
    number: 3,
    label: "Composition",
    shortLabel: "Composition",
    subtitle: "Subject placement, visual hierarchy, leading lines, framing, and negative space.",
  },
  {
    key: "lighting",
    number: 4,
    label: "Lighting",
    shortLabel: "Lighting",
    subtitle: "Apparent light direction, shadow softness, falloff, and subject separation.",
  },
  {
    key: "colourTone",
    number: 5,
    label: "Colour & Tone",
    shortLabel: "Colour & Tone",
    subtitle: "Colour relationships, warm/cool balance, saturation, contrast, and WB cues.",
  },
  {
    key: "photographyConcepts",
    number: 6,
    label: "Photography Concepts",
    shortLabel: "Concepts",
    subtitle: "Key photographic ideas demonstrated visually in your image and why they matter.",
  },
] as const;

export const EXPLORE_LOADING_MESSAGES: readonly string[] = [
  "Preparing your optimized photograph for exploration...",
  "Exploring visible photography techniques, light, and composition...",
  "Connecting camera science and tonal data with what appears in your image...",
  "Organizing six focused learning guides from this single analysis...",
] as const;

export type AiAnalysisStatus = "idle" | "loading" | "success" | "cancelled" | "error";

export interface ExploreWorkspaceState {
  session: LocalPhotoAnalysisSession | null;
  localProcessing: boolean;
  localError: string | null;
  privacyDisclosureSeen: boolean;
  aiStatus: AiAnalysisStatus;
  aiResult: ExplorePhotoResponseBody | null;
  aiError: ExploreUiError | null;
  activeCategory: ExploreCategoryKey;
  activeRequestId: number;
}

export const INITIAL_EXPLORE_WORKSPACE_STATE: ExploreWorkspaceState = {
  session: null,
  localProcessing: false,
  localError: null,
  privacyDisclosureSeen: false,
  aiStatus: "idle",
  aiResult: null,
  aiError: null,
  activeCategory: "exposureLight",
  activeRequestId: 0,
};

export type ExploreWorkspaceAction =
  | { type: "START_LOCAL_PROCESSING" }
  | { type: "SET_LOCAL_ERROR"; message: string }
  | { type: "SET_LOCAL_SESSION"; session: LocalPhotoAnalysisSession }
  | { type: "MARK_PRIVACY_DISCLOSURE_SEEN" }
  | { type: "START_AI_ANALYSIS"; requestId: number }
  | {
      type: "AI_ANALYSIS_SUCCEEDED";
      requestId: number;
      result: ExplorePhotoResponseBody;
    }
  | {
      type: "AI_ANALYSIS_CANCELLED";
      requestId: number;
    }
  | {
      type: "AI_ANALYSIS_FAILED";
      requestId: number;
      error: ExploreUiError;
    }
  | { type: "SELECT_CATEGORY"; category: ExploreCategoryKey }
  | { type: "RESET_ALL" };

export function exploreWorkspaceReducer(
  state: ExploreWorkspaceState,
  action: ExploreWorkspaceAction
): ExploreWorkspaceState {
  switch (action.type) {
    case "START_LOCAL_PROCESSING":
      return {
        ...state,
        localProcessing: true,
        localError: null,
      };

    case "SET_LOCAL_ERROR":
      return {
        ...state,
        localProcessing: false,
        localError: action.message,
      };

    case "SET_LOCAL_SESSION":
      return {
        ...state,
        session: action.session,
        localProcessing: false,
        localError: null,
        // Clear previous AI exploration and invalidate any prior in-flight generation
        aiStatus: "idle",
        aiResult: null,
        aiError: null,
        activeCategory: "exposureLight",
        activeRequestId: state.activeRequestId + 1,
      };

    case "MARK_PRIVACY_DISCLOSURE_SEEN":
      if (state.privacyDisclosureSeen) return state;
      return {
        ...state,
        privacyDisclosureSeen: true,
      };

    case "START_AI_ANALYSIS":
      // Guard against invalid launch without processed photo, visible disclosure, or while active
      if (
        !state.session ||
        !state.privacyDisclosureSeen ||
        state.aiStatus === "loading" ||
        state.aiStatus === "success"
      ) {
        return state;
      }
      return {
        ...state,
        aiStatus: "loading",
        aiError: null,
        activeRequestId: action.requestId,
      };

    case "AI_ANALYSIS_SUCCEEDED":
      // Ignore stale responses for replaced/reset photographs or superseded request IDs
      if (!state.session || action.requestId !== state.activeRequestId) {
        return state;
      }
      return {
        ...state,
        aiStatus: "success",
        aiResult: action.result,
        aiError: null,
        activeCategory: state.activeCategory || "exposureLight",
      };

    case "AI_ANALYSIS_CANCELLED":
      if (!state.session || action.requestId !== state.activeRequestId) {
        return state;
      }
      return {
        ...state,
        aiStatus: "cancelled",
        aiError: null,
      };

    case "AI_ANALYSIS_FAILED":
      if (!state.session || action.requestId !== state.activeRequestId) {
        return state;
      }
      return {
        ...state,
        // Keep `state.session`, EXIF, histogram, and local measurements intact!
        aiStatus: "error",
        aiError: action.error,
      };

    case "SELECT_CATEGORY":
      return {
        ...state,
        activeCategory: action.category,
      };

    case "RESET_ALL":
      return {
        ...INITIAL_EXPLORE_WORKSPACE_STATE,
        // Increment ID so any lingering async completion immediately becomes stale
        activeRequestId: state.activeRequestId + 1,
      };

    default:
      return state;
  }
}

export function canTriggerExploreAnalysis(state: ExploreWorkspaceState): boolean {
  return Boolean(
    state.session &&
      state.privacyDisclosureSeen &&
      state.aiStatus !== "loading" &&
      state.aiStatus !== "success" &&
      !state.aiResult
  );
}

/**
 * Coordinates an explicit user-initiated exploration run cleanly for both React UI
 * and headless unit tests without ever triggering duplicate or unrequested API calls.
 */
export async function runExplicitPhotoExploration(params: {
  getState: () => ExploreWorkspaceState;
  dispatch: (action: ExploreWorkspaceAction) => void;
  nextRequestId: () => number;
  signal: AbortSignal;
  fetchImpl?: FetchLike;
  timeoutMs?: number;
}): Promise<boolean> {
  const current = params.getState();
  if (!canTriggerExploreAnalysis(current) || !current.session) {
    return false;
  }

  // If cached result already exists in memory for the current session, do not re-fetch
  if (current.aiResult) {
    return true;
  }

  const requestId = params.nextRequestId();
  const targetSession = current.session;
  params.dispatch({ type: "START_AI_ANALYSIS", requestId });

  try {
    const result = await requestExplorePhotoAnalysis(targetSession, {
      signal: params.signal,
      fetchImpl: params.fetchImpl,
      timeoutMs: params.timeoutMs,
    });
    params.dispatch({
      type: "AI_ANALYSIS_SUCCEEDED",
      requestId,
      result,
    });
    return true;
  } catch (error: unknown) {
    if (error instanceof ExploreClientRequestError) {
      if (error.uiError.kind === "CLIENT_ABORTED") {
        params.dispatch({ type: "AI_ANALYSIS_CANCELLED", requestId });
        return false;
      }
      params.dispatch({
        type: "AI_ANALYSIS_FAILED",
        requestId,
        error: error.uiError,
      });
      return false;
    }

    params.dispatch({
      type: "AI_ANALYSIS_FAILED",
      requestId,
      error: {
        kind: "UNEXPECTED_ERROR",
        title: "Unexpected exploration error",
        message:
          "Something unexpected interrupted the AI analysis. Your local photo telemetry remains safe.",
        retryable: true,
      },
    });
    return false;
  }
}
