import type { SanitizedExifMetadata } from "../types/explore";

export const EXIF_NOT_AVAILABLE = "Not available";

const ALLOWED_EXIF_PICK_TAGS = [
  "Make",
  "Model",
  "LensModel",
  "LensMake",
  "FocalLength",
  "FocalLengthIn35mmFormat",
  "FNumber",
  "ApertureValue",
  "ExposureTime",
  "ShutterSpeedValue",
  "ISO",
  "ISOSpeedRatings",
  "ExposureBiasValue",
  "ExposureCompensation",
  "DateTimeOriginal",
  "CreateDate",
  "ExifImageWidth",
  "ExifImageHeight",
  "ImageWidth",
  "ImageHeight",
] as const;

/** Any tag matching these keys is explicitly rejected regardless of parser output */
export const SENSITIVE_TAG_KEY_REGEX =
  /gps|latitude|longitude|altitude|datestamp|timestamp|serial|bodyserial|lensserial|owner|artist|copyright|author|creator|usercomment|makernote|thumbnail|address|city|location/i;

function isFinitePositiveNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value > 0;
}

function cleanString(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.replace(/\0/g, "").trim();
  return trimmed.length > 0 ? trimmed : null;
}

export function formatShutterSpeedLabel(exposureSeconds: unknown): string {
  if (!isFinitePositiveNumber(exposureSeconds)) {
    return EXIF_NOT_AVAILABLE;
  }

  if (exposureSeconds >= 1) {
    const rounded = Math.round(exposureSeconds * 10) / 10;
    return `${Number.isInteger(rounded) ? rounded.toFixed(0) : rounded.toFixed(1)} s`;
  }

  const denominator = Math.round(1 / exposureSeconds);
  if (denominator <= 1) {
    return `${exposureSeconds.toFixed(2)} s`;
  }
  return `1/${denominator} s`;
}

export function formatApertureLabel(fNumber: unknown): string {
  if (!isFinitePositiveNumber(fNumber)) {
    return EXIF_NOT_AVAILABLE;
  }
  const rounded = Math.round(fNumber * 10) / 10;
  return `f/${Number.isInteger(rounded) ? rounded.toFixed(0) : rounded.toFixed(1)}`;
}

export function formatFocalLengthLabel(
  focalMm: unknown,
  focal35mm?: unknown
): string {
  if (!isFinitePositiveNumber(focalMm)) {
    return EXIF_NOT_AVAILABLE;
  }
  const baseRounded = Math.round(focalMm * 10) / 10;
  const baseText = `${Number.isInteger(baseRounded) ? baseRounded.toFixed(0) : baseRounded} mm`;

  if (isFinitePositiveNumber(focal35mm)) {
    const eqRounded = Math.round(focal35mm);
    if (eqRounded !== Math.round(baseRounded)) {
      return `${baseText} (35mm eq: ${eqRounded} mm)`;
    }
  }
  return baseText;
}

export function formatIsoLabel(iso: unknown): string {
  const num = Array.isArray(iso) ? iso[0] : iso;
  if (!isFinitePositiveNumber(num)) {
    return EXIF_NOT_AVAILABLE;
  }
  return `ISO ${Math.round(num)}`;
}

export function formatExposureBiasLabel(biasEv: unknown): string {
  if (typeof biasEv !== "number" || !Number.isFinite(biasEv)) {
    return EXIF_NOT_AVAILABLE;
  }
  const rounded = Math.round(biasEv * 10) / 10;
  if (Math.abs(rounded) < 0.05) {
    return "0.0 EV";
  }
  const sign = rounded > 0 ? "+" : "";
  return `${sign}${rounded.toFixed(1)} EV`;
}

export function formatCaptureDateLabel(dateValue: unknown): string {
  if (dateValue instanceof Date && !Number.isNaN(dateValue.getTime())) {
    return dateValue.toISOString().slice(0, 16).replace("T", " ");
  }
  if (typeof dateValue === "string") {
    const cleaned = cleanString(dateValue);
    if (!cleaned) return EXIF_NOT_AVAILABLE;
    // Normalize common EXIF format "YYYY:MM:DD HH:MM:SS" -> "YYYY-MM-DD HH:MM"
    const match = cleaned.match(/^(\d{4})[:\-](\d{2})[:\-](\d{2})(?:[ T](\d{2}:\d{2}))?/);
    if (match) {
      return match[4] ? `${match[1]}-${match[2]}-${match[3]} ${match[4]}` : `${match[1]}-${match[2]}-${match[3]}`;
    }
    return cleaned;
  }
  return EXIF_NOT_AVAILABLE;
}

export function createEmptyExifMetadata(): SanitizedExifMetadata {
  return {
    make: EXIF_NOT_AVAILABLE,
    model: EXIF_NOT_AVAILABLE,
    lensModel: EXIF_NOT_AVAILABLE,
    focalLength: EXIF_NOT_AVAILABLE,
    aperture: EXIF_NOT_AVAILABLE,
    shutterSpeed: EXIF_NOT_AVAILABLE,
    iso: EXIF_NOT_AVAILABLE,
    exposureCompensation: EXIF_NOT_AVAILABLE,
    captureDate: EXIF_NOT_AVAILABLE,
    exifDimensions: EXIF_NOT_AVAILABLE,
    hasAnyExif: false,
    rawNumbers: {
      focalLengthMm: null,
      focalLength35mmEq: null,
      fNumber: null,
      exposureTimeSeconds: null,
      isoValue: null,
      exposureBiasEv: null,
    },
  };
}

/**
 * Filters raw parsed metadata strictly through a safe allowlist while discarding
 * GPS coordinates, serial numbers, owner names, and any unrecognized tags.
 * Missing metadata stays explicitly "Not available" and is never guessed.
 */
export function sanitizeExifRecord(raw: unknown): SanitizedExifMetadata {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return createEmptyExifMetadata();
  }

  const safeDict: Record<string, unknown> = {};
  for (const [key, val] of Object.entries(raw)) {
    if (SENSITIVE_TAG_KEY_REGEX.test(key)) continue;
    if ((ALLOWED_EXIF_PICK_TAGS as readonly string[]).includes(key)) {
      safeDict[key] = val;
    }
  }

  const make = cleanString(safeDict.Make) ?? EXIF_NOT_AVAILABLE;
  const model = cleanString(safeDict.Model) ?? EXIF_NOT_AVAILABLE;

  const lensName = cleanString(safeDict.LensModel);
  const lensMaker = cleanString(safeDict.LensMake);
  const lensModel =
    lensName && lensMaker && !lensName.toLowerCase().includes(lensMaker.toLowerCase())
      ? `${lensMaker} ${lensName}`
      : lensName ?? EXIF_NOT_AVAILABLE;

  const focalRaw = isFinitePositiveNumber(safeDict.FocalLength) ? safeDict.FocalLength : null;
  const focal35Raw = isFinitePositiveNumber(safeDict.FocalLengthIn35mmFormat)
    ? safeDict.FocalLengthIn35mmFormat
    : null;
  const focalLength = formatFocalLengthLabel(focalRaw, focal35Raw);

  const fNumberRaw = isFinitePositiveNumber(safeDict.FNumber) ? safeDict.FNumber : null;
  const aperture = formatApertureLabel(fNumberRaw);

  const exposureTimeRaw = isFinitePositiveNumber(safeDict.ExposureTime)
    ? safeDict.ExposureTime
    : null;
  const shutterSpeed = formatShutterSpeedLabel(exposureTimeRaw);

  const rawIsoVal = Array.isArray(safeDict.ISOSpeedRatings)
    ? safeDict.ISOSpeedRatings[0]
    : safeDict.ISO ?? safeDict.ISOSpeedRatings;
  const isoNum = isFinitePositiveNumber(rawIsoVal) ? Math.round(rawIsoVal) : null;
  const iso = formatIsoLabel(isoNum);

  const biasRaw =
    typeof safeDict.ExposureBiasValue === "number" && Number.isFinite(safeDict.ExposureBiasValue)
      ? safeDict.ExposureBiasValue
      : typeof safeDict.ExposureCompensation === "number" &&
          Number.isFinite(safeDict.ExposureCompensation)
        ? safeDict.ExposureCompensation
        : null;
  const exposureCompensation = formatExposureBiasLabel(biasRaw);

  const captureDate = formatCaptureDateLabel(
    safeDict.DateTimeOriginal ?? safeDict.CreateDate
  );

  const exifW = isFinitePositiveNumber(safeDict.ExifImageWidth ?? safeDict.ImageWidth)
    ? Math.round((safeDict.ExifImageWidth ?? safeDict.ImageWidth) as number)
    : null;
  const exifH = isFinitePositiveNumber(safeDict.ExifImageHeight ?? safeDict.ImageHeight)
    ? Math.round((safeDict.ExifImageHeight ?? safeDict.ImageHeight) as number)
    : null;
  const exifDimensions =
    exifW && exifH ? `${exifW} × ${exifH} px` : EXIF_NOT_AVAILABLE;

  const hasAnyExif = [
    make,
    model,
    lensModel,
    focalLength,
    aperture,
    shutterSpeed,
    iso,
    exposureCompensation,
    captureDate,
    exifDimensions,
  ].some((v) => v !== EXIF_NOT_AVAILABLE);

  return {
    make,
    model,
    lensModel,
    focalLength,
    aperture,
    shutterSpeed,
    iso,
    exposureCompensation,
    captureDate,
    exifDimensions,
    hasAnyExif,
    rawNumbers: {
      focalLengthMm: focalRaw,
      focalLength35mmEq: focal35Raw,
      fNumber: fNumberRaw,
      exposureTimeSeconds: exposureTimeRaw,
      isoValue: isoNum,
      exposureBiasEv: biasRaw,
    },
  };
}

/**
 * Extracts and sanitizes safe EXIF camera telemetry strictly locally in memory.
 * Disables GPS, MakerNote, XMP, IPTC, ICC, and embedded thumbnail blocks at parse time.
 */
export async function extractSanitizedExif(
  input: File | Uint8Array | ArrayBuffer
): Promise<SanitizedExifMetadata> {
  try {
    const exifrModule = await import("exifr");
    const parseFn = exifrModule.parse ?? exifrModule.default?.parse;
    if (typeof parseFn !== "function") {
      return createEmptyExifMetadata();
    }

    const raw: unknown = await parseFn(input, {
      tiff: true,
      exif: true,
      ifd1: false,
      gps: false,
      interop: false,
      makerNote: false,
      userComment: false,
      xmp: false,
      iptc: false,
      icc: false,
      jfif: false,
      sanitize: true,
      mergeOutput: true,
      pick: [...ALLOWED_EXIF_PICK_TAGS],
    });

    return sanitizeExifRecord(raw);
  } catch {
    return createEmptyExifMetadata();
  }
}
