import type {
  DeterministicImageMetrics,
  LocalPhotoAnalysisSession,
  PreprocessedAiImage,
} from "../types/explore";
import { extractSanitizedExif } from "./exif";
import { analyzeDecodedPixelBuffer, computeScaledDimensions } from "./image-metrics";
import { validateAndDecodeBrowserImage } from "./image-validation";

export const DEFAULT_ANALYSIS_CANVAS_MAX_DIM = 640;
export const DEFAULT_AI_PREPROCESS_MAX_DIM = 1280;
export const DEFAULT_AI_PREPROCESS_MAX_BYTES = 1024 * 1024; // 1 MB

function yieldToMainThread(): Promise<void> {
  return new Promise((resolve) => {
    if (typeof requestAnimationFrame === "function") {
      requestAnimationFrame(() => resolve());
    } else {
      setTimeout(resolve, 0);
    }
  });
}

function canvasToBlobAsync(
  canvas: HTMLCanvasElement,
  mimeType: string,
  quality: number
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error("Canvas failed to encode optimized JPEG analysis copy."));
          return;
        }
        resolve(blob);
      },
      mimeType,
      quality
    );
  });
}

function blobToDataUrlAsync(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result);
      } else {
        reject(new Error("Failed to convert encoded JPEG blob to data URL."));
      }
    };
    reader.onerror = () => reject(new Error("FileReader error during JPEG preprocessing."));
    reader.readAsDataURL(blob);
  });
}

/**
 * Extracts deterministic pixel metrics from a resized Canvas analysis copy without blocking UI.
 */
export async function computeBrowserPixelMetrics(
  imageElement: CanvasImageSource,
  originalWidth: number,
  originalHeight: number,
  maxAnalysisDimension = DEFAULT_ANALYSIS_CANVAS_MAX_DIM
): Promise<DeterministicImageMetrics> {
  if (typeof document === "undefined") {
    throw new Error("computeBrowserPixelMetrics requires a browser document.");
  }

  const scaled = computeScaledDimensions(originalWidth, originalHeight, maxAnalysisDimension);
  const canvas = document.createElement("canvas");
  canvas.width = scaled.width;
  canvas.height = scaled.height;

  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) {
    throw new Error("Unable to acquire 2D canvas context for local pixel analysis.");
  }

  ctx.clearRect(0, 0, scaled.width, scaled.height);
  ctx.drawImage(imageElement, 0, 0, scaled.width, scaled.height);
  await yieldToMainThread();

  const imageData = ctx.getImageData(0, 0, scaled.width, scaled.height);
  const metrics = analyzeDecodedPixelBuffer(
    imageData.data,
    scaled.width,
    scaled.height,
    originalWidth,
    originalHeight
  );

  // Release canvas memory promptly
  canvas.width = 0;
  canvas.height = 0;
  return metrics;
}

/**
 * Prepares a separate resized, metadata-stripped JPEG copy (<= 1280px, < 1 MB target)
 * for future AI analysis. Never overwrites the original photograph or calls any API.
 */
export async function createOptimizedJpegCopy(
  imageElement: CanvasImageSource,
  originalWidth: number,
  originalHeight: number,
  options: { maxDimension?: number; maxBytes?: number } = {}
): Promise<PreprocessedAiImage> {
  if (typeof document === "undefined") {
    throw new Error("createOptimizedJpegCopy requires a browser document.");
  }

  const maxDim = options.maxDimension ?? DEFAULT_AI_PREPROCESS_MAX_DIM;
  const maxBytes = options.maxBytes ?? DEFAULT_AI_PREPROCESS_MAX_BYTES;

  let currentMaxDim = maxDim;
  const qualities = [0.85, 0.74, 0.62, 0.5];

  for (let dimPass = 0; dimPass < 2; dimPass++) {
    const scaled = computeScaledDimensions(originalWidth, originalHeight, currentMaxDim);
    const canvas = document.createElement("canvas");
    canvas.width = scaled.width;
    canvas.height = scaled.height;

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      throw new Error("Unable to acquire 2D canvas context for JPEG preprocessing.");
    }

    // Fill opaque neutral black behind transparent PNG/WebP alpha channels before JPEG encoding
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, scaled.width, scaled.height);
    ctx.drawImage(imageElement, 0, 0, scaled.width, scaled.height);

    for (const q of qualities) {
      await yieldToMainThread();
      const blob = await canvasToBlobAsync(canvas, "image/jpeg", q);
      if (blob.size <= maxBytes || (dimPass === 1 && q === qualities[qualities.length - 1])) {
        const dataUrl = await blobToDataUrlAsync(blob);
        canvas.width = 0;
        canvas.height = 0;
        return {
          dataUrl,
          mimeType: "image/jpeg",
          width: scaled.width,
          height: scaled.height,
          byteSize: blob.size,
          qualityUsed: q,
          strippedMetadata: true,
        };
      }
    }

    canvas.width = 0;
    canvas.height = 0;
    currentMaxDim = Math.round(currentMaxDim * 0.75);
  }

  throw new Error("Unable to compress optimized JPEG analysis copy below the size budget.");
}

/**
 * Full Milestone 2 local pipeline: validates, decodes, parses sanitized EXIF,
 * computes deterministic pixel telemetry, and prepares the stripped JPEG analysis copy.
 */
export async function processPhotographLocally(
  file: File
): Promise<LocalPhotoAnalysisSession> {
  const decoded = await validateAndDecodeBrowserImage(file);

  try {
    await yieldToMainThread();
    const [exif, metrics, optimizedAiImage] = await Promise.all([
      extractSanitizedExif(file),
      computeBrowserPixelMetrics(decoded.imageElement, decoded.width, decoded.height),
      createOptimizedJpegCopy(decoded.imageElement, decoded.width, decoded.height),
    ]);

    return {
      fileName: file.name,
      fileSizeBytes: file.size,
      mimeType: decoded.mimeType,
      previewObjectUrl: decoded.objectUrl,
      exif,
      metrics,
      optimizedAiImage,
    };
  } catch (err) {
    decoded.cleanup();
    throw err;
  }
}
