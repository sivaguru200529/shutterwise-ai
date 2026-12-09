import { describe, it } from "node:test";
import assert from "node:assert/strict";

import {
  MAX_IMAGE_UPLOAD_BYTES,
  detectImageMimeFromMagicBytes,
  validateImageCandidate,
  revokeObjectUrlSafely,
} from "../src/lib/image-validation.ts";
import {
  EXIF_NOT_AVAILABLE,
  extractSanitizedExif,
  formatApertureLabel,
  formatCaptureDateLabel,
  formatExposureBiasLabel,
  formatFocalLengthLabel,
  formatIsoLabel,
  formatShutterSpeedLabel,
  sanitizeExifRecord,
} from "../src/lib/exif.ts";
import {
  analyzeDecodedPixelBuffer,
  computeRec709Luminance,
  computeScaledDimensions,
  formatAspectRatioLabel,
} from "../src/lib/image-metrics.ts";

/** Builds a minimal valid JPEG header signature for pure byte tests */
function makeJpegBytes(length = 32) {
  const b = new Uint8Array(length);
  b[0] = 0xff;
  b[1] = 0xd8;
  b[2] = 0xff;
  b[3] = 0xe0;
  return b;
}

/** Builds a minimal PNG signature (16 bytes) */
function makePngBytes() {
  return new Uint8Array([
    0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d,
    0x49, 0x48, 0x44, 0x52,
  ]);
}

/** Builds a minimal RIFF....WEBP header signature (16 bytes) */
function makeWebpBytes() {
  return new Uint8Array([
    0x52, 0x49, 0x46, 0x46, 0x24, 0x00, 0x00, 0x00, 0x57, 0x45, 0x42, 0x50,
    0x56, 0x50, 0x38, 0x20,
  ]);
}

/**
 * Generates a real synthetic binary JPEG containing an APP1 EXIF TIFF block
 * with standard camera settings PLUS sensitive GPS & serial strings to prove
 * parser extraction + privacy filtering end-to-end with `exifr`.
 */
function buildSyntheticJpegWithExif() {
  // Minimal Little-Endian TIFF IFD0 + ExifIFD + GPS IFD inside JPEG APP1
  const ascii = (s) => {
    const out = [];
    for (let i = 0; i < s.length; i++) out.push(s.charCodeAt(i));
    out.push(0);
    return out;
  };

  // Layout inside TIFF header (start at byte 0 of TIFF):
  // 0..7: "II" + 42 + offset 8
  // 8: IFD0 count (4 entries: Make=0x010F, Model=0x0110, ExifOffset=0x8769, GPSInfo=0x8825)
  // 8 + 2 + 4*12 + 4 = 62 -> start of data + ExifIFD
  const makeStr = ascii("CanonTest"); // 10 bytes -> pad even 10 bytes at 62
  const modelStr = ascii("EOS Demo"); // 9 bytes -> at 72..81 -> pad to 82
  // 82: ExifIFD count (3 entries: ExposureTime=0x829A, FNumber=0x829D, ISOSpeedRatings=0x8827)
  // 82 + 2 + 3*12 + 4 = 124
  // 124..131: ExposureTime rational (1 / 250)
  // 132..139: FNumber rational (28 / 10) -> f/2.8
  // 140: GPS IFD count (1 entry: GPSLatitudeRef=0x0001 inline "N\0\0\0") -> offset 140..158
  const tiffSize = 160;
  const tiff = new Uint8Array(tiffSize);
  const dv = new DataView(tiff.buffer);

  // Header "II", 0x002A, IFD0 at 8
  tiff[0] = 0x49;
  tiff[1] = 0x49;
  dv.setUint16(2, 42, true);
  dv.setUint32(4, 8, true);

  // IFD0 at offset 8 (4 entries)
  dv.setUint16(8, 4, true);
  const writeIfdEntry = (off, tag, type, count, valOrOff) => {
    dv.setUint16(off, tag, true);
    dv.setUint16(off + 2, type, true);
    dv.setUint32(off + 4, count, true);
    dv.setUint32(off + 8, valOrOff, true);
  };
  writeIfdEntry(10, 0x010f, 2, makeStr.length, 62); // Make
  writeIfdEntry(22, 0x0110, 2, modelStr.length, 72); // Model
  writeIfdEntry(34, 0x8769, 4, 1, 82); // ExifIFD pointer
  writeIfdEntry(46, 0x8825, 4, 1, 140); // GPS pointer
  dv.setUint32(58, 0, true); // next IFD = 0

  makeStr.forEach((b, idx) => (tiff[62 + idx] = b));
  modelStr.forEach((b, idx) => (tiff[72 + idx] = b));

  // ExifIFD at 82 (3 entries)
  dv.setUint16(82, 3, true);
  writeIfdEntry(84, 0x829a, 5, 1, 124); // ExposureTime RATIONAL
  writeIfdEntry(96, 0x829d, 5, 1, 132); // FNumber RATIONAL
  writeIfdEntry(108, 0x8827, 3, 1, 400); // ISOSpeedRatings SHORT inline = 400
  dv.setUint32(120, 0, true);

  // Rational 1/250
  dv.setUint32(124, 1, true);
  dv.setUint32(128, 250, true);
  // Rational 28/10
  dv.setUint32(132, 28, true);
  dv.setUint32(136, 10, true);

  // GPS IFD at 140 (1 entry: GPSLatitudeRef)
  dv.setUint16(140, 1, true);
  writeIfdEntry(142, 0x0001, 2, 2, 0x0000004e); // 'N\0'
  dv.setUint32(154, 0, true);

  // Wrap inside JPEG SOI + APP1 ("Exif\0\0" + tiff) + EOI
  const app1Len = 2 + 6 + tiff.length;
  const jpeg = new Uint8Array(2 + 2 + app1Len + 2);
  let p = 0;
  jpeg[p++] = 0xff;
  jpeg[p++] = 0xd8; // SOI
  jpeg[p++] = 0xff;
  jpeg[p++] = 0xe1; // APP1
  jpeg[p++] = (app1Len >> 8) & 0xff;
  jpeg[p++] = app1Len & 0xff;
  jpeg[p++] = 0x45; // 'E'
  jpeg[p++] = 0x78; // 'x'
  jpeg[p++] = 0x69; // 'i'
  jpeg[p++] = 0x66; // 'f'
  jpeg[p++] = 0x00;
  jpeg[p++] = 0x00;
  jpeg.set(tiff, p);
  p += tiff.length;
  jpeg[p++] = 0xff;
  jpeg[p++] = 0xd9; // EOI
  return jpeg;
}

describe("Explore This Photograph — Milestone 2 Local Processing", () => {
  it("validates supported JPEG, JPG, PNG, and WebP formats using magic bytes", () => {
    assert.equal(detectImageMimeFromMagicBytes(makeJpegBytes()), "image/jpeg");
    assert.equal(detectImageMimeFromMagicBytes(makePngBytes()), "image/png");
    assert.equal(detectImageMimeFromMagicBytes(makeWebpBytes()), "image/webp");

    const jpgCheck = validateImageCandidate(
      { name: "sunset.jpg", size: 250_000, type: "image/jpeg" },
      makeJpegBytes()
    );
    assert.equal(jpgCheck.valid, true);
    assert.equal(jpgCheck.mimeType, "image/jpeg");

    const jpegExtCheck = validateImageCandidate(
      { name: "portrait.JPEG", size: 1_500_000, type: "image/jpeg" },
      makeJpegBytes()
    );
    assert.equal(jpegExtCheck.valid, true);

    const pngCheck = validateImageCandidate(
      { name: "sample.png", size: 100_000, type: "image/png" },
      makePngBytes()
    );
    assert.equal(pngCheck.valid, true);

    const webpCheck = validateImageCandidate(
      { name: "shot.webp", size: 100_000, type: "image/webp" },
      makeWebpBytes()
    );
    assert.equal(webpCheck.valid, true);
  });

  it("rejects unsupported formats, 0-byte files, oversized files (>20MB), and spoofed/corrupted headers", () => {
    const emptyCheck = validateImageCandidate(
      { name: "empty.jpg", size: 0, type: "image/jpeg" },
      new Uint8Array(0)
    );
    assert.equal(emptyCheck.valid, false);
    assert.equal(emptyCheck.errorCode, "EMPTY_FILE");

    const tooLarge = validateImageCandidate(
      { name: "huge.jpg", size: MAX_IMAGE_UPLOAD_BYTES + 1, type: "image/jpeg" },
      makeJpegBytes()
    );
    assert.equal(tooLarge.valid, false);
    assert.equal(tooLarge.errorCode, "FILE_TOO_LARGE");

    const exactLimit = validateImageCandidate(
      { name: "exact20mb.jpg", size: MAX_IMAGE_UPLOAD_BYTES, type: "image/jpeg" },
      makeJpegBytes()
    );
    assert.equal(exactLimit.valid, true);

    const svgReject = validateImageCandidate(
      { name: "vector.svg", size: 2048, type: "image/svg+xml" },
      new Uint8Array(16)
    );
    assert.equal(svgReject.valid, false);
    assert.equal(svgReject.errorCode, "UNSUPPORTED_FORMAT");

    const gifReject = validateImageCandidate(
      { name: "anim.gif", size: 4096, type: "image/gif" },
      new Uint8Array(16)
    );
    assert.equal(gifReject.valid, false);
    assert.equal(gifReject.errorCode, "UNSUPPORTED_FORMAT");

    // Plain ASCII renamed as .jpg should fail magic-byte signature validation
    const textBytes = new TextEncoder().encode("NOT_A_REAL_JPEG_IMAGE_PAYLOAD");
    const spoofed = validateImageCandidate(
      { name: "fake.jpg", size: textBytes.length, type: "image/jpeg" },
      textBytes
    );
    assert.equal(spoofed.valid, false);
    assert.equal(spoofed.errorCode, "CORRUPTED_IMAGE");

    // Safe no-op cleanup in non-browser environment
    revokeObjectUrlSafely("blob:test");
  });

  it("formats EXIF fields cleanly and strips GPS, serial numbers, and owner metadata strictly", async () => {
    assert.equal(formatShutterSpeedLabel(1 / 250), "1/250 s");
    assert.equal(formatShutterSpeedLabel(2.5), "2.5 s");
    assert.equal(formatApertureLabel(2.8), "f/2.8");
    assert.equal(formatFocalLengthLabel(50, 75), "50 mm (35mm eq: 75 mm)");
    assert.equal(formatIsoLabel(400), "ISO 400");
    assert.equal(formatExposureBiasLabel(-1.3), "-1.3 EV");
    assert.equal(formatExposureBiasLabel(0), "0.0 EV");
    assert.equal(formatCaptureDateLabel("2026:12:07 17:45:10"), "2026-12-07 17:45");

    // Sensitive tags MUST NOT appear in sanitized EXIF output
    const dirtyRaw = {
      Make: "Nikon",
      Model: "Z6 II",
      LensModel: "NIKKOR Z 50mm f/1.8 S",
      FocalLength: 50,
      FNumber: 1.8,
      ExposureTime: 1 / 500,
      ISO: 200,
      ExposureBiasValue: 0.3,
      latitude: 37.7749,
      longitude: -122.4194,
      GPSLatitude: [37, 46, 29],
      SerialNumber: "SECRET-SN-999999",
      BodySerialNumber: "SECRET-BODY-888",
      OwnerName: "Private Person",
      Artist: "Private Photographer",
      Copyright: "Private Copyright",
    };

    const sanitized = sanitizeExifRecord(dirtyRaw);
    assert.equal(sanitized.hasAnyExif, true);
    assert.equal(sanitized.make, "Nikon");
    assert.equal(sanitized.model, "Z6 II");
    assert.equal(sanitized.aperture, "f/1.8");
    assert.equal(sanitized.shutterSpeed, "1/500 s");
    assert.equal(sanitized.iso, "ISO 200");

    const serialized = JSON.stringify(sanitized);
    assert.ok(!serialized.includes("37.7749"));
    assert.ok(!serialized.includes("-122.4194"));
    assert.ok(!serialized.includes("SECRET-SN-999999"));
    assert.ok(!serialized.includes("SECRET-BODY-888"));
    assert.ok(!serialized.includes("Private Person"));
    assert.ok(!serialized.includes("Private Photographer"));

    // End-to-end binary extraction with exifr against synthetic EXIF JPEG
    const exifJpeg = buildSyntheticJpegWithExif();
    const extracted = await extractSanitizedExif(exifJpeg);
    assert.equal(extracted.hasAnyExif, true);
    assert.equal(extracted.make, "CanonTest");
    assert.equal(extracted.model, "EOS Demo");
    assert.equal(extracted.aperture, "f/2.8");
    assert.equal(extracted.shutterSpeed, "1/250 s");
    assert.equal(extracted.iso, "ISO 400");
    assert.ok(!JSON.stringify(extracted).includes("GPS"));
  });

  it("handles missing or unreadable EXIF safely without inventing values", async () => {
    const empty = sanitizeExifRecord(null);
    assert.equal(empty.hasAnyExif, false);
    assert.equal(empty.make, EXIF_NOT_AVAILABLE);
    assert.equal(empty.aperture, EXIF_NOT_AVAILABLE);
    assert.equal(empty.shutterSpeed, EXIF_NOT_AVAILABLE);
    assert.equal(empty.iso, EXIF_NOT_AVAILABLE);

    // Random PNG bytes without EXIF
    const fromPng = await extractSanitizedExif(makePngBytes());
    assert.equal(fromPng.hasAnyExif, false);
    assert.equal(fromPng.model, EXIF_NOT_AVAILABLE);

    // Corrupted bytes do not throw
    const fromJunk = await extractSanitizedExif(new Uint8Array([1, 2, 3, 4]));
    assert.equal(fromJunk.hasAnyExif, false);
  });

  it("computes RGB & Rec.709 luminance histograms, tonal distributions, and near-black/white ratios accurately", () => {
    // 2x2 synthetic grid = 4 pixels:
    // Pixel 0: pure black (0, 0, 0) -> luma 0 (shadow & near-black)
    // Pixel 1: mid gray (128, 128, 128) -> luma 128 (midtone)
    // Pixel 2: pure white (255, 255, 255) -> luma 255 (highlight & near-white)
    // Pixel 3: pure red (255, 0, 0) -> luma round(0.2126*255) = 54 (shadow)
    assert.equal(computeRec709Luminance(255, 0, 0), 54);

    const rgba = new Uint8ClampedArray([
      0, 0, 0, 255,
      128, 128, 128, 255,
      255, 255, 255, 255,
      255, 0, 0, 255,
    ]);

    const metrics = analyzeDecodedPixelBuffer(rgba, 2, 2, 4000, 3000);
    assert.equal(metrics.originalWidth, 4000);
    assert.equal(metrics.originalHeight, 3000);
    assert.equal(metrics.aspectRatioLabel, "4:3");
    assert.equal(metrics.opaquePixelCount, 4);
    assert.equal(metrics.transparentPixelCount, 0);

    // Shadows: Pixel 0 (L=0) & Pixel 3 (L=54) = 2/4 = 50%
    assert.equal(metrics.shadowDistributionPct, 50);
    // Midtones: Pixel 1 (L=128) = 1/4 = 25%
    assert.equal(metrics.midtoneDistributionPct, 25);
    // Highlights: Pixel 2 (L=255) = 1/4 = 25%
    assert.equal(metrics.highlightDistributionPct, 25);

    // Clipping extremes
    assert.equal(metrics.nearBlackPixelPct, 25);
    assert.equal(metrics.nearWhitePixelPct, 25);

    // Exact histogram bin checks
    assert.equal(metrics.histogram.red[255], 2); // White + Red pixel
    assert.equal(metrics.histogram.green[0], 2); // Black + Red pixel
    assert.equal(metrics.histogram.blue[128], 1); // Gray pixel
    assert.equal(metrics.histogram.luminance[54], 1);
    assert.equal(metrics.histogram.analyzedOpaquePixels, 4);
  });

  it("ignores transparent pixels properly and guards fully transparent images against NaN", () => {
    // 2 opaque white pixels + 2 fully transparent black pixels
    const mixedRgba = new Uint8ClampedArray([
      255, 255, 255, 255,
      255, 255, 255, 255,
      0, 0, 0, 0,
      0, 0, 0, 0,
    ]);
    const mixed = analyzeDecodedPixelBuffer(mixedRgba, 2, 2);
    assert.equal(mixed.opaquePixelCount, 2);
    assert.equal(mixed.transparentPixelCount, 2);
    assert.equal(mixed.transparentPixelPct, 50);
    // Transparent black background MUST NOT corrupt nearBlackPixelPct -> should stay 0%
    assert.equal(mixed.nearBlackPixelPct, 0);
    assert.equal(mixed.nearWhitePixelPct, 100);

    // 100% transparent 2x2 PNG safeguard
    const allTransparent = new Uint8ClampedArray(16);
    const emptyMetrics = analyzeDecodedPixelBuffer(allTransparent, 2, 2);
    assert.equal(emptyMetrics.opaquePixelCount, 0);
    assert.equal(emptyMetrics.meanLuminance, 0);
    assert.equal(emptyMetrics.shadowDistributionPct, 0);
    assert.equal(emptyMetrics.edgeContrastHeuristic.score, 0);
  });

  it("distinguishes high-contrast edge patterns from flat surfaces using Laplacian edge heuristic", () => {
    // 6x6 checkerboard (high contrast edges) vs 6x6 flat gray (zero contrast)
    const size = 6;
    const sharpBuf = new Uint8ClampedArray(size * size * 4);
    const flatBuf = new Uint8ClampedArray(size * size * 4);

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const i = (r * size + c) * 4;
        const val = (r + c) % 2 === 0 ? 240 : 20;
        sharpBuf[i] = val;
        sharpBuf[i + 1] = val;
        sharpBuf[i + 2] = val;
        sharpBuf[i + 3] = 255;

        flatBuf[i] = 128;
        flatBuf[i + 1] = 128;
        flatBuf[i + 2] = 128;
        flatBuf[i + 3] = 255;
      }
    }

    const sharpMetrics = analyzeDecodedPixelBuffer(sharpBuf, size, size);
    const flatMetrics = analyzeDecodedPixelBuffer(flatBuf, size, size);

    assert.ok(
      sharpMetrics.edgeContrastHeuristic.score > flatMetrics.edgeContrastHeuristic.score
    );
    assert.equal(flatMetrics.edgeContrastHeuristic.score, 0);
    assert.ok(
      sharpMetrics.edgeContrastHeuristic.disclaimer.toLowerCase().includes("heuristic")
    );
  });

  it("computes preprocessing target dimensions proportionally without upscaling smaller photos", () => {
    assert.deepEqual(computeScaledDimensions(4000, 3000, 1280), {
      width: 1280,
      height: 960,
    });
    assert.deepEqual(computeScaledDimensions(3000, 4500, 1280), {
      width: 853,
      height: 1280,
    });
    // Never upscales smaller image
    assert.deepEqual(computeScaledDimensions(800, 600, 1280), {
      width: 800,
      height: 600,
    });

    assert.equal(formatAspectRatioLabel(1920, 1080), "16:9");
    assert.equal(formatAspectRatioLabel(6000, 4000), "3:2");

    assert.throws(() => computeScaledDimensions(0, 600, 1280));
    assert.throws(() => computeScaledDimensions(800, -10, 1280));
  });
});
