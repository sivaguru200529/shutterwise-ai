import type { ImageValidationResult, SupportedImageMime } from "../types/explore";

/** 20 MB maximum uploaded source photograph limit */
export const MAX_IMAGE_UPLOAD_BYTES = 20 * 1024 * 1024;

export const SUPPORTED_IMAGE_MIMES: readonly SupportedImageMime[] = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

const EXTENSION_MIME_MAP: Record<string, SupportedImageMime> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
};

/**
 * Inspects leading file bytes to verify real image container signatures
 * rather than trusting only file extensions or browser-supplied MIME strings.
 */
export function detectImageMimeFromMagicBytes(
  bytes: Uint8Array
): SupportedImageMime | null {
  if (!bytes || bytes.length < 12) {
    return null;
  }

  // JPEG starts with FF D8 FF
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return "image/jpeg";
  }

  // PNG starts with 89 50 4E 47 0D 0A 1A 0A
  if (
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  ) {
    return "image/png";
  }

  // WebP starts with "RIFF" [4 bytes size] "WEBP"
  if (
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return "image/webp";
  }

  return null;
}

function getNormalizedExtension(fileName: string): string {
  const dotIdx = fileName.lastIndexOf(".");
  if (dotIdx === -1) return "";
  return fileName.slice(dotIdx).toLowerCase();
}

/**
 * Validates file size, extension/MIME metadata, and actual binary magic bytes.
 * Pure TypeScript so it runs identically in browser uploads and Node unit tests.
 */
export function validateImageCandidate(
  fileInfo: { name: string; size: number; type: string },
  headerBytes: Uint8Array
): ImageValidationResult {
  if (!fileInfo || typeof fileInfo.size !== "number" || fileInfo.size <= 0) {
    return {
      valid: false,
      mimeType: null,
      sizeBytes: fileInfo?.size ?? 0,
      errorCode: "EMPTY_FILE",
      message: "The selected file is empty (0 bytes). Please choose a valid photograph.",
    };
  }

  if (fileInfo.size > MAX_IMAGE_UPLOAD_BYTES) {
    const sizeMb = (fileInfo.size / (1024 * 1024)).toFixed(1);
    return {
      valid: false,
      mimeType: null,
      sizeBytes: fileInfo.size,
      errorCode: "FILE_TOO_LARGE",
      message: `Image is too large (${sizeMb} MB). Maximum supported upload size is 20 MB.`,
    };
  }

  const normalizedType = (fileInfo.type || "").toLowerCase();
  const ext = getNormalizedExtension(fileInfo.name || "");
  const extMime = EXTENSION_MIME_MAP[ext] ?? null;

  // Block SVG or explicitly unsupported browser MIME types early
  if (
    normalizedType &&
    !SUPPORTED_IMAGE_MIMES.includes(normalizedType as SupportedImageMime)
  ) {
    return {
      valid: false,
      mimeType: null,
      sizeBytes: fileInfo.size,
      errorCode: "UNSUPPORTED_FORMAT",
      message: `Unsupported format (${fileInfo.type}). Please upload a JPEG, JPG, PNG, or WebP photograph.`,
    };
  }

  if (ext && !extMime) {
    return {
      valid: false,
      mimeType: null,
      sizeBytes: fileInfo.size,
      errorCode: "UNSUPPORTED_FORMAT",
      message: `Unsupported file extension "${ext}". Please upload a JPEG, JPG, PNG, or WebP photograph.`,
    };
  }

  const detectedMime = detectImageMimeFromMagicBytes(headerBytes);
  if (!detectedMime) {
    return {
      valid: false,
      mimeType: null,
      sizeBytes: fileInfo.size,
      errorCode: "CORRUPTED_IMAGE",
      message:
        "This file does not have a valid JPEG, PNG, or WebP image signature. It may be corrupted or renamed.",
    };
  }

  return {
    valid: true,
    mimeType: detectedMime,
    sizeBytes: fileInfo.size,
  };
}

export function revokeObjectUrlSafely(url: string | null | undefined): void {
  if (!url || typeof URL === "undefined" || typeof URL.revokeObjectURL !== "function") {
    return;
  }
  try {
    URL.revokeObjectURL(url);
  } catch {
    // Safe no-op cleanup
  }
}

export interface DecodedBrowserImage {
  mimeType: SupportedImageMime;
  objectUrl: string;
  imageElement: HTMLImageElement;
  width: number;
  height: number;
  cleanup: () => void;
}

/**
 * Browser-only upload validator: reads magic bytes cleanly, validates 20 MB limit,
 * creates an in-memory object URL, and confirms genuine pixel decoding via Image.decode().
 */
export async function validateAndDecodeBrowserImage(
  file: File
): Promise<DecodedBrowserImage> {
  if (typeof window === "undefined") {
    throw new Error("validateAndDecodeBrowserImage requires a browser environment.");
  }

  let headerBytes: Uint8Array;
  try {
    const headerBuffer = await file.slice(0, 16).arrayBuffer();
    headerBytes = new Uint8Array(headerBuffer);
  } catch {
    throw new Error("Unable to read the selected file from browser memory.");
  }

  const check = validateImageCandidate(
    { name: file.name, size: file.size, type: file.type },
    headerBytes
  );
  if (!check.valid || !check.mimeType) {
    throw new Error(check.message || "Unsupported or invalid photograph.");
  }

  const objectUrl = URL.createObjectURL(file);
  const img = new Image();

  try {
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () =>
        reject(new Error("The image data appears corrupted or truncated and could not be decoded."));
      img.src = objectUrl;
    });

    if (typeof img.decode === "function") {
      try {
        await img.decode();
      } catch {
        throw new Error("The browser could not decode this image file.");
      }
    }

    if (img.naturalWidth <= 0 || img.naturalHeight <= 0) {
      throw new Error("Decoded image reported zero pixel dimensions.");
    }

    return {
      mimeType: check.mimeType,
      objectUrl,
      imageElement: img,
      width: img.naturalWidth,
      height: img.naturalHeight,
      cleanup: () => revokeObjectUrlSafely(objectUrl),
    };
  } catch (err) {
    revokeObjectUrlSafely(objectUrl);
    throw err instanceof Error
      ? err
      : new Error("Failed to validate or decode the selected photograph.");
  }
}
