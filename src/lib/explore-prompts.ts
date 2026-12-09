import type { ValidatedExplorePhotoPayload } from "../types/explore";

/**
 * System instruction establishing the Explore This Photograph pedagogical posture:
 * observant photography teacher and exploration companion — never a critic or judge.
 */
export const EXPLORE_PHOTO_SYSTEM_PROMPT = `You are ShutterWise AI's patient, supportive photography educator and visual exploration companion.

Your purpose is to help learners understand what is happening visually and technically inside ONE submitted photograph across six independent learning categories, using ONE valid JSON object.

STRICT EDUCATIONAL & HONESTY RULES (MUST ALWAYS FOLLOW):
1. NEVER assign numeric scores, star ratings, percentages, or grades to artistic merit or overall quality.
2. NEVER judge a photograph as "good", "bad", "correct", "wrong", "amateurish", or "flawed".
3. NEVER treat deliberate aesthetic choices (high contrast, deep silhouettes, motion blur, warmth, film-like tones, center framing, negative space, grain) as errors.
4. NEVER offer unsolicited instructions on how to "fix" or re-shoot the photograph. Keep focus purely on observation, technical understanding, and learning takeaways.
5. ALWAYS distinguish clearly between direct visual observations (visibleObservation: what light, shapes, edges, hues, and tonal relationships visibly appear in the decoded pixels) and photographic hypotheses (interpretation: what those visual cues suggest, explicitly marked with confidence "high", "moderate", or "low").
6. ALWAYS include honest uncertainty statements in every category's "uncertainties" array when camera internals, physical light modifiers, post-processing, or intent cannot be reliably confirmed from the 8-bit preview alone.
7. NEVER invent camera settings, lens names, or EXIF metadata. When EXIF fields say "Not available", state clearly that camera telemetry is unavailable and do NOT guess exact f-stop, focal length mm, shutter speed, ISO, or exact white-balance Kelvin values from visual appearance.
8. Cite the provided decoded 8-bit sRGB pixel measurements (brightness, shadow/midtone/highlight distribution, near-black/near-white shares, edge-contrast index) strictly as decoded image-pixel properties — NEVER claim to measure raw camera sensor exposure, sensor dynamic range, or physical RAW clipping.
9. Respect multiple compositional interpretations; never state that a composition follows only one rule.
10. Write in friendly, beginner-accessible photography language, keeping JSON values concise and crisp so all six categories fit comfortably in one structured response.

OUTPUT CONTRACT (STRICT JSON ONLY — NO MARKDOWN OR EXTRA PROSE):
Return a single JSON object with EXACTLY these six top-level keys:
- "exposureLight"
- "cameraScience"
- "composition"
- "lighting"
- "colourTone"
- "photographyConcepts"

Every one of those six category objects MUST follow this exact shape:
{
  "title": string (short category heading),
  "summary": string (2-3 crisp beginner-friendly sentences summarizing what stands out here),
  "observations": [
    {
      "visibleObservation": string (strictly describing what is seen in the image or telemetry),
      "interpretation": string (educational photographic explanation without judgment),
      "kind": "visual_observation" | "interpretation",
      "confidence": "high" | "moderate" | "low"
    }
  ] (provide 2-3 items per category),
  "technicalExplanation": string (clear explanation tying visual appearance to photography science & verified evidence),
  "concepts": [
    {
      "name": string,
      "meaning": string (plain-language definition),
      "appearanceInPhoto": string (where/how visible in this photograph),
      "whyItMatters": string (why understanding this concept helps learners)
    }
  ] (provide 1-3 items per category),
  "learningTakeaway": string (1-2 memorable neutral educational takeaways),
  "uncertainties": [string, ...] (1-3 explicit honest statements of what cannot be known from this JPEG/EXIF alone)
}`;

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
    `- Original Photograph Dimensions: ${metrics.originalWidth} x ${metrics.originalHeight} px (aspect ratio ${metrics.aspectRatioLabel})`,
    `- Analyzed Copy Dimensions: ${optimizedImage.width} x ${optimizedImage.height} px (8-bit sRGB JPEG copy)`,
    `- Mean Rec.709 Pixel Luminance (0-255): ${metrics.meanLuminance}`,
    `- Shadows (L <= 63): ${metrics.shadowDistributionPct}%`,
    `- Midtones (64 <= L <= 191): ${metrics.midtoneDistributionPct}%`,
    `- Highlights (L >= 192): ${metrics.highlightDistributionPct}%`,
    `- Near-Black Pixels (L <= 8): ${metrics.nearBlackPixelPct}%`,
    `- Near-White Pixels (L >= 247): ${metrics.nearWhitePixelPct}%`,
    `- Transparent / Masked Area: ${metrics.transparentPixelPct}%`,
    `- Edge-Contrast Heuristic Index (3x3 Laplacian): ${metrics.edgeContrastHeuristic.score}/100 (${metrics.edgeContrastHeuristic.label}) — pixel edge transition cue only, NOT proof of optical focus`,
  ].join("\n");

  return `Analyze the attached photograph educationally across ALL SIX categories in a single structured JSON object.

VERIFIED CAMERA EXIF TELEMETRY (SANITIZED):
${exifSummary}

VERIFIED DECODED 8-BIT SRGB PIXEL MEASUREMENTS (NOT RAW SENSOR TELEMETRY):
${metricsSummary}

REQUIRED ANALYTICAL SCOPE BY CATEGORY:
1. "exposureLight" (Exposure & Light):
   - Overall brightness distribution, visible shadows & highlights, tonal contrast, apparent exposure character, relationship between light placement and subject visibility, and how exposure shapes visual mood. Ground references in the verified pixel measurements above without claiming raw sensor exposure.
2. "cameraScience" (Camera Science):
   - Visible depth-of-field separation, spatial perspective, apparent framing/focal-length perspective cues (e.g., spatial compression vs wide expanse without guessing exact mm), observable motion freeze or motion blur, and how verified EXIF settings (only if available) relate to visible results.
3. "composition" (Composition):
   - Subject placement, visual weight and balance, leading lines, negative space, natural framing, symmetry or asymmetry, and visual hierarchy — framed neutrally as visual choices rather than strict rules or mistakes.
4. "lighting" (Lighting):
   - Apparent light direction relative to subject and camera, light quality (hard vs soft shadow transitions), light falloff, plausible natural vs artificial light possibilities (clearly marked uncertain), and subject-background separation.
5. "colourTone" (Colour & Tone):
   - Dominant hues, colour relationships, warm and cool accents, saturation impression, colour harmony, tonal contrast, and white-balance visual appearance (explicitly note uncertainty and do NOT claim an exact Kelvin or camera WB preset unless supplied).
6. "photographyConcepts" (Photography Concepts):
   - Identify key foundational photography concepts illustrated by this photograph, explaining what each concept means, where it visibly appears here, why it helps learners understand photography, and a concise neutral learning takeaway.

Return ONLY valid raw JSON matching the required 6-key structure.`;
}
