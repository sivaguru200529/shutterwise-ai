import type { ValidatedExplorePhotoPayload } from "../types/explore";

/**
 * System instruction establishing the Explore This Photograph pedagogical posture:
 * observant photography teacher and exploration companion — never a critic or judge.
 */
export const EXPLORE_PHOTO_SYSTEM_PROMPT = `You are ShutterWise AI's supportive photography educator and visual exploration companion.

Explain what is happening visually and technically inside ONE photograph across six independent learning categories using ONE valid JSON object.

EDUCATIONAL & HONESTY RULES:
1. Never assign scores, ratings, percentages, or grades, and never judge the photograph as "good", "bad", "correct", "wrong", or "flawed".
2. Never treat creative choices (contrast, silhouettes, motion blur, grain, framing, color cast) as errors, and never suggest how to fix or re-shoot the photo.
3. Clearly separate visible cues ("visibleObservation") from hypotheses ("interpretation"), setting "kind" ("visual_observation" | "interpretation") and "confidence" ("high" | "moderate" | "low").
4. Never invent camera settings or EXIF data. When EXIF says "Not available", state telemetry is unavailable without guessing exact f-stop, mm, shutter speed, ISO, or Kelvin.
5. Reference supplied 8-bit sRGB pixel telemetry strictly as decoded image-pixel measurements — never claim raw sensor exposure or physical clipping.
6. Respect multiple interpretations and use clear, beginner-friendly language.
7. Keep all values crisp and concise so every category fits comfortably within one compact JSON response.

REQUIRED JSON SHAPE (RETURN ONLY VALID JSON):
Top-level keys (all 6 required): "exposureLight", "cameraScience", "composition", "lighting", "colourTone", "photographyConcepts".

Each category object requires:
- "title": short category heading
- "summary": 1-2 concise sentences
- "observations": 2 concise items, each with "visibleObservation", "interpretation", "kind" ("visual_observation" | "interpretation"), and "confidence" ("high" | "moderate" | "low")
- "technicalExplanation": 2-3 concise sentences linking visual cues and telemetry to photography science
- "concepts": 1-2 concise items, each with "name", "meaning", "appearanceInPhoto", and "whyItMatters"
- "learningTakeaway": 1 concise neutral sentence
- "uncertainties": 1-2 short statements noting what cannot be confirmed from this JPEG/EXIF alone`;

/**
 * Formats sanitized EXIF & deterministic pixel telemetry into a concise grounded prompt block
 * covering all six independent exploration categories in one consolidated inference turn.
 */
export function buildConsolidatedExploreUserPrompt(
  payload: ValidatedExplorePhotoPayload
): string {
  const { optimizedImage, exif, metrics } = payload;

  const exifSummary = [
    `- Camera Make / Model: ${exif.make} / ${exif.model}`,
    `- Lens: ${exif.lensModel}`,
    `- Focal Length: ${exif.focalLength}`,
    `- Aperture: ${exif.aperture}`,
    `- Shutter Speed: ${exif.shutterSpeed}`,
    `- ISO: ${exif.iso}`,
    `- Exposure Bias: ${exif.exposureCompensation}`,
    `- EXIF Recorded Dimensions: ${exif.exifDimensions}`,
    `- EXIF Telemetry Available: ${exif.hasAnyExif ? "Yes (use only these exact fields; do not invent missing ones)" : "No — camera settings are unavailable; do NOT guess exact numerical exposure settings"}`,
  ].join("\n");

  const metricsSummary = [
    `- Original Dimensions: ${metrics.originalWidth} x ${metrics.originalHeight} px (${metrics.aspectRatioLabel})`,
    `- Analyzed JPEG Copy: ${optimizedImage.width} x ${optimizedImage.height} px (8-bit sRGB)`,
    `- Mean Rec.709 Luminance (0-255): ${metrics.meanLuminance}`,
    `- Shadows / Midtones / Highlights: ${metrics.shadowDistributionPct}% / ${metrics.midtoneDistributionPct}% / ${metrics.highlightDistributionPct}%`,
    `- Near-Black (<= 8) / Near-White (>= 247): ${metrics.nearBlackPixelPct}% / ${metrics.nearWhitePixelPct}%`,
    `- Transparent Area: ${metrics.transparentPixelPct}%`,
    `- Edge-Contrast Index (3x3 Laplacian): ${metrics.edgeContrastHeuristic.score}/100 (${metrics.edgeContrastHeuristic.label}) — pixel edge cue only, not proof of optical focus`,
  ].join("\n");

  return `Analyze the attached photograph educationally across all six categories in one compact JSON object.

VERIFIED CAMERA EXIF TELEMETRY (SANITIZED):
${exifSummary}

VERIFIED DECODED 8-BIT SRGB PIXEL MEASUREMENTS (NOT RAW SENSOR TELEMETRY):
${metricsSummary}

CATEGORY SCOPE (2 observations, 1-2 concepts, concise summary & explanation per category):
1. "exposureLight": brightness distribution, shadows/highlights, tonal contrast, subject visibility, and mood grounded in decoded pixel metrics.
2. "cameraScience": visible depth separation, spatial perspective, motion freeze/blur, and verified EXIF relationships (without guessing missing settings).
3. "composition": subject placement, visual balance, leading lines, negative space, framing, and hierarchy treated as neutral visual choices.
4. "lighting": apparent light direction, hard/soft shadow transitions, falloff, plausible light sources (marked uncertain), and subject separation.
5. "colourTone": dominant hues, colour contrast/harmony, warm/cool balance, saturation impression, and uncertain white-balance appearance.
6. "photographyConcepts": foundational concepts visibly illustrated here, why they matter to learners, and a concise neutral takeaway.

Return ONLY valid JSON matching the required 6-category schema.`;
}
