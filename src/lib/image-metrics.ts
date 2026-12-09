import type {
  DeterministicImageMetrics,
  EdgeContrastHeuristic,
  EdgeContrastLabel,
  HistogramData,
} from "../types/explore";

/** Pixel luminance threshold boundaries across 8-bit 0..255 Rec.709 scale */
export const LUMINANCE_SHADOW_MAX = 63;
export const LUMINANCE_HIGHLIGHT_MIN = 192;
export const LUMINANCE_NEAR_BLACK_MAX = 8;
export const LUMINANCE_NEAR_WHITE_MIN = 247;
export const ALPHA_OPAQUE_THRESHOLD = 128;

export const PIXEL_MEASUREMENT_DISCLAIMER =
  "Measurements describe decoded 8-bit sRGB browser image pixels from a downsampled analysis copy (not raw camera sensor measurements).";

export const EDGE_CONTRAST_DISCLAIMER =
  "Edge-contrast heuristic measuring local 3x3 pixel luminance transitions. Shallow depth-of-field bokeh, fog, or smooth skies lower scores naturally and cannot prove focus accuracy or capture quality.";

/**
 * Computes proportionally scaled integer dimensions constrained cleanly to maxDimension
 * without upscaling images already smaller than the ceiling.
 */
export function computeScaledDimensions(
  width: number,
  height: number,
  maxDimension: number
): { width: number; height: number } {
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    throw new Error("Image width and height must be positive finite numbers.");
  }
  if (!Number.isFinite(maxDimension) || maxDimension < 1) {
    throw new Error("maxDimension must be a positive number.");
  }

  const w = Math.round(width);
  const h = Math.round(height);
  const maxSide = Math.max(w, h);

  if (maxSide <= maxDimension) {
    return { width: w, height: h };
  }

  const scale = maxDimension / maxSide;
  return {
    width: Math.max(1, Math.round(w * scale)),
    height: Math.max(1, Math.round(h * scale)),
  };
}

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export function formatAspectRatioLabel(width: number, height: number): string {
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    return "Unknown";
  }
  const ratio = width / height;
  if (Math.abs(ratio - 1) < 0.02) return "1:1";
  if (Math.abs(ratio - 1.5) < 0.03) return "3:2";
  if (Math.abs(ratio - 2 / 3) < 0.03) return "2:3";
  if (Math.abs(ratio - 4 / 3) < 0.03) return "4:3";
  if (Math.abs(ratio - 3 / 4) < 0.03) return "3:4";
  if (Math.abs(ratio - 16 / 9) < 0.03) return "16:9";
  if (Math.abs(ratio - 9 / 16) < 0.03) return "9:16";

  const divisor = gcd(Math.round(width), Math.round(height));
  const rw = Math.round(width / divisor);
  const rh = Math.round(height / divisor);
  if (rw <= 25 && rh <= 25) {
    return `${rw}:${rh}`;
  }
  return `${ratio.toFixed(2)}:1`;
}

/**
 * Computes ITU-R BT.709 relative sRGB luminance (0..255) from 8-bit RGB channels.
 */
export function computeRec709Luminance(r: number, g: number, b: number): number {
  const y = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return Math.min(255, Math.max(0, Math.round(y)));
}

function roundToOneDecimal(val: number): number {
  return Math.round(val * 10) / 10;
}

function classifyEdgeContrast(variance: number, pairs: number): EdgeContrastHeuristic {
  if (pairs < 4) {
    return {
      score: 0,
      label: "Insufficient Opaque Detail",
      disclaimer: EDGE_CONTRAST_DISCLAIMER,
    };
  }

  // Normalize variance empirically to readable 0..100 heuristic index via sqrt scale
  const score = Math.min(100, Math.round(Math.sqrt(Math.max(0, variance)) * 1.4));
  let label: EdgeContrastLabel;
  if (score < 12) {
    label = "Very Low Edge Contrast";
  } else if (score < 30) {
    label = "Low Edge Contrast";
  } else if (score < 60) {
    label = "Moderate Edge Contrast";
  } else {
    label = "High Edge Contrast";
  }

  return {
    score,
    label,
    disclaimer: EDGE_CONTRAST_DISCLAIMER,
  };
}

/**
 * Pure deterministic pixel buffer analysis operating strictly on RGBA byte arrays.
 * Skips transparent/mostly-transparent pixels (alpha < 128) in histogram & exposure metrics
 * while reporting transparency ratios cleanly.
 */
export function analyzeDecodedPixelBuffer(
  rgba: Uint8ClampedArray,
  analyzedWidth: number,
  analyzedHeight: number,
  originalWidth = analyzedWidth,
  originalHeight = analyzedHeight
): DeterministicImageMetrics {
  const w = Math.round(analyzedWidth);
  const h = Math.round(analyzedHeight);
  const totalSampledPixels = w * h;

  if (w <= 0 || h <= 0 || rgba.length < totalSampledPixels * 4) {
    throw new Error("Invalid RGBA buffer length relative to analyzed pixel dimensions.");
  }

  const red = new Array<number>(256).fill(0);
  const green = new Array<number>(256).fill(0);
  const blue = new Array<number>(256).fill(0);
  const luminance = new Array<number>(256).fill(0);

  // Float luminance grid (-1 indicates transparent pixel omitted from edge kernel)
  const lumaGrid = new Float32Array(totalSampledPixels);
  lumaGrid.fill(-1);

  let opaquePixelCount = 0;
  let transparentPixelCount = 0;
  let luminanceSum = 0;
  let shadowCount = 0;
  let midtoneCount = 0;
  let highlightCount = 0;
  let nearBlackCount = 0;
  let nearWhiteCount = 0;

  for (let i = 0; i < totalSampledPixels; i++) {
    const offset = i * 4;
    const alpha = rgba[offset + 3];

    if (alpha < ALPHA_OPAQUE_THRESHOLD) {
      transparentPixelCount++;
      continue;
    }

    const r = rgba[offset];
    const g = rgba[offset + 1];
    const b = rgba[offset + 2];
    const y = computeRec709Luminance(r, g, b);

    opaquePixelCount++;
    red[r]++;
    green[g]++;
    blue[b]++;
    luminance[y]++;
    lumaGrid[i] = y;
    luminanceSum += y;

    if (y <= LUMINANCE_SHADOW_MAX) {
      shadowCount++;
    } else if (y >= LUMINANCE_HIGHLIGHT_MIN) {
      highlightCount++;
    } else {
      midtoneCount++;
    }

    if (y <= LUMINANCE_NEAR_BLACK_MAX) {
      nearBlackCount++;
    }
    if (y >= LUMINANCE_NEAR_WHITE_MIN) {
      nearWhiteCount++;
    }
  }

  let maxChannelCount = 0;
  let maxLuminanceCount = 0;
  for (let b = 0; b < 256; b++) {
    if (red[b] > maxChannelCount) maxChannelCount = red[b];
    if (green[b] > maxChannelCount) maxChannelCount = green[b];
    if (blue[b] > maxChannelCount) maxChannelCount = blue[b];
    if (luminance[b] > maxLuminanceCount) maxLuminanceCount = luminance[b];
  }

  // Discrete 3x3 4-neighbor Laplacian variance across interior opaque pixels
  let lapSum = 0;
  let lapSqSum = 0;
  let lapCount = 0;

  if (w >= 3 && h >= 3 && opaquePixelCount > 0) {
    for (let row = 1; row < h - 1; row++) {
      for (let col = 1; col < w - 1; col++) {
        const idx = row * w + col;
        const c = lumaGrid[idx];
        const up = lumaGrid[idx - w];
        const down = lumaGrid[idx + w];
        const left = lumaGrid[idx - 1];
        const right = lumaGrid[idx + 1];

        if (c < 0 || up < 0 || down < 0 || left < 0 || right < 0) {
          continue;
        }

        const lap = up + down + left + right - 4 * c;
        lapSum += lap;
        lapSqSum += lap * lap;
        lapCount++;
      }
    }
  }

  const lapMean = lapCount > 0 ? lapSum / lapCount : 0;
  const lapVariance = lapCount > 0 ? Math.max(0, lapSqSum / lapCount - lapMean * lapMean) : 0;

  const pctDenominator = Math.max(1, opaquePixelCount);
  const transparentPixelPct =
    totalSampledPixels > 0
      ? roundToOneDecimal((transparentPixelCount / totalSampledPixels) * 100)
      : 0;

  const histogram: HistogramData = {
    red,
    green,
    blue,
    luminance,
    maxChannelCount,
    maxLuminanceCount,
    analyzedOpaquePixels: opaquePixelCount,
  };

  return {
    originalWidth: Math.round(originalWidth),
    originalHeight: Math.round(originalHeight),
    aspectRatioLabel: formatAspectRatioLabel(originalWidth, originalHeight),
    analyzedWidth: w,
    analyzedHeight: h,
    totalSampledPixels,
    opaquePixelCount,
    transparentPixelCount,
    transparentPixelPct,
    meanLuminance: opaquePixelCount > 0 ? roundToOneDecimal(luminanceSum / opaquePixelCount) : 0,
    shadowDistributionPct:
      opaquePixelCount > 0 ? roundToOneDecimal((shadowCount / pctDenominator) * 100) : 0,
    midtoneDistributionPct:
      opaquePixelCount > 0 ? roundToOneDecimal((midtoneCount / pctDenominator) * 100) : 0,
    highlightDistributionPct:
      opaquePixelCount > 0 ? roundToOneDecimal((highlightCount / pctDenominator) * 100) : 0,
    nearBlackPixelPct:
      opaquePixelCount > 0 ? roundToOneDecimal((nearBlackCount / pctDenominator) * 100) : 0,
    nearWhitePixelPct:
      opaquePixelCount > 0 ? roundToOneDecimal((nearWhiteCount / pctDenominator) * 100) : 0,
    histogram,
    edgeContrastHeuristic: classifyEdgeContrast(lapVariance, lapCount),
    pixelMeasurementNote: PIXEL_MEASUREMENT_DISCLAIMER,
  };
}
