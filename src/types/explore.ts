export type SupportedImageMime = "image/jpeg" | "image/png" | "image/webp";

export type ImageValidationErrorCode =
  | "EMPTY_FILE"
  | "FILE_TOO_LARGE"
  | "UNSUPPORTED_FORMAT"
  | "CORRUPTED_IMAGE";

export interface ImageValidationResult {
  valid: boolean;
  mimeType: SupportedImageMime | null;
  sizeBytes: number;
  errorCode?: ImageValidationErrorCode;
  message?: string;
}

export interface SanitizedExifMetadata {
  make: string;
  model: string;
  lensModel: string;
  focalLength: string;
  aperture: string;
  shutterSpeed: string;
  iso: string;
  exposureCompensation: string;
  captureDate: string;
  exifDimensions: string;
  hasAnyExif: boolean;
  /** Optional sanitized numeric camera primitives when genuinely recorded in EXIF */
  rawNumbers: {
    focalLengthMm: number | null;
    focalLength35mmEq: number | null;
    fNumber: number | null;
    exposureTimeSeconds: number | null;
    isoValue: number | null;
    exposureBiasEv: number | null;
  };
}

export interface HistogramData {
  red: number[];
  green: number[];
  blue: number[];
  luminance: number[];
  maxChannelCount: number;
  maxLuminanceCount: number;
  analyzedOpaquePixels: number;
}

export type EdgeContrastLabel =
  | "Insufficient Opaque Detail"
  | "Very Low Edge Contrast"
  | "Low Edge Contrast"
  | "Moderate Edge Contrast"
  | "High Edge Contrast";

export interface EdgeContrastHeuristic {
  score: number;
  label: EdgeContrastLabel;
  disclaimer: string;
}

export interface DeterministicImageMetrics {
  originalWidth: number;
  originalHeight: number;
  aspectRatioLabel: string;
  analyzedWidth: number;
  analyzedHeight: number;
  totalSampledPixels: number;
  opaquePixelCount: number;
  transparentPixelCount: number;
  transparentPixelPct: number;
  meanLuminance: number;
  shadowDistributionPct: number;
  midtoneDistributionPct: number;
  highlightDistributionPct: number;
  nearBlackPixelPct: number;
  nearWhitePixelPct: number;
  histogram: HistogramData;
  edgeContrastHeuristic: EdgeContrastHeuristic;
  pixelMeasurementNote: string;
}

export interface PreprocessedAiImage {
  dataUrl: string;
  mimeType: "image/jpeg";
  width: number;
  height: number;
  byteSize: number;
  qualityUsed: number;
  strippedMetadata: true;
}

export interface LocalPhotoAnalysisSession {
  fileName: string;
  fileSizeBytes: number;
  mimeType: SupportedImageMime;
  previewObjectUrl: string;
  exif: SanitizedExifMetadata;
  metrics: DeterministicImageMetrics;
  optimizedAiImage: PreprocessedAiImage;
}

// ---------------------------------------------------------------------------
// Milestone 3 — Consolidated Groq Vision Backend Types
// ---------------------------------------------------------------------------

export type ExploreCategoryKey =
  | "exposureLight"
  | "cameraScience"
  | "composition"
  | "lighting"
  | "colourTone"
  | "photographyConcepts";

export type ObservationKind = "visual_observation" | "interpretation";

export type ConfidenceLevel = "high" | "moderate" | "low";

export interface ExploreObservation {
  visibleObservation: string;
  interpretation: string;
  kind: ObservationKind;
  confidence: ConfidenceLevel;
}

export interface ExploreConceptItem {
  name: string;
  meaning: string;
  appearanceInPhoto: string;
  whyItMatters: string;
}

export interface ExploreCategoryAnalysis {
  title: string;
  summary: string;
  observations: ExploreObservation[];
  technicalExplanation: string;
  concepts: ExploreConceptItem[];
  learningTakeaway: string;
  uncertainties: string[];
}

export interface ExplorePhotoCategoriesResult {
  exposureLight: ExploreCategoryAnalysis;
  cameraScience: ExploreCategoryAnalysis;
  composition: ExploreCategoryAnalysis;
  lighting: ExploreCategoryAnalysis;
  colourTone: ExploreCategoryAnalysis;
  photographyConcepts: ExploreCategoryAnalysis;
}

export interface ExploreOptimizedImageInput {
  dataUrl: string;
  mimeType: "image/jpeg";
  width: number;
  height: number;
  byteSize: number;
  strippedMetadata: true;
}

export interface ExploreMetricsInput {
  originalWidth: number;
  originalHeight: number;
  aspectRatioLabel: string;
  analyzedWidth: number;
  analyzedHeight: number;
  opaquePixelCount: number;
  transparentPixelCount?: number;
  transparentPixelPct: number;
  meanLuminance: number;
  shadowDistributionPct: number;
  midtoneDistributionPct: number;
  highlightDistributionPct: number;
  nearBlackPixelPct: number;
  nearWhitePixelPct: number;
  histogram?: Partial<HistogramData>;
  edgeContrastHeuristic: {
    score: number;
    label: string;
  };
}

export interface ExplorePhotoRequestBody {
  optimizedImage: ExploreOptimizedImageInput;
  exif?: Partial<SanitizedExifMetadata> | null;
  metrics: ExploreMetricsInput;
}

export interface ValidatedExplorePhotoPayload {
  optimizedImage: ExploreOptimizedImageInput;
  exif: SanitizedExifMetadata;
  metrics: ExploreMetricsInput;
  fingerprint: string;
}

export interface ExplorePhotoResponseBody {
  model: string;
  analyzedAt: string;
  singleRequestConsolidated: true;
  categories: ExplorePhotoCategoriesResult;
  privacyDisclosure: string;
}

export type ExplorePhotoErrorCode =
  | "INVALID_REQUEST"
  | "PAYLOAD_TOO_LARGE"
  | "UNSUPPORTED_MEDIA_TYPE"
  | "CONFIG_MISSING"
  | "RATE_LIMITED"
  | "DUPLICATE_IN_FLIGHT"
  | "PROVIDER_AUTH_ERROR"
  | "PROVIDER_UNAVAILABLE"
  | "GATEWAY_TIMEOUT"
  | "INVALID_AI_RESPONSE"
  | "CLIENT_ABORTED"
  | "SERVER_ERROR";

export interface ExplorePhotoErrorResponse {
  error: string;
  code: ExplorePhotoErrorCode;
  retryAfterSeconds?: number;
}
