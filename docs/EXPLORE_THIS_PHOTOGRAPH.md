# Explore This Photograph — Technical & Privacy Reference

## 1. Feature Overview

**Explore This Photograph** (`/explore`) is a guided visual photography workspace inside ShutterWise AI designed to help learners understand exposure, camera science, composition, lighting, colour, and foundational photographic concepts behind any uploaded photograph—strictly as an educational companion without numeric ratings, quality scores, or unsolicited critiques.

### User Journey

1. Open `/explore`.
2. Drop or select a local JPEG, JPG, PNG, or WebP photograph (up to 20 MB).
3. Browser-local inspection validates file signatures, extracts sanitized EXIF fields (`"Not available"` when missing), calculates RGB and Rec.709 luminance histograms, measures tonal distribution and edge contrast, and prepares a metadata-stripped JPEG copy (`<= 1280 px`). No AI call occurs on upload.
4. Review the expanded **Your photograph and privacy** disclosure before deciding whether to run AI exploration.
5. Click **Analyse Photograph** to dispatch **one consolidated** `POST /api/explore-photo` request.
6. Switch freely across all six educational categories stored in React memory with **zero additional API requests**.

---

## 2. Six Exploration Categories

1. **Exposure & Light** — Tonal weight across shadows, midtones, and highlights, contrast relationships, apparent exposure character, and grounded references to 8-bit decoded luminance statistics.
2. **Camera Science** — Depth-of-field appearance, spatial perspective cues, observable motion freeze/blur, and verified EXIF relationships (never guessing unrecorded camera settings).
3. **Composition** — Subject placement, visual weight and balance, leading lines, framing, negative space, symmetry/asymmetry, and visual hierarchy presented without subjective scoring.
4. **Lighting** — Apparent light direction, hard vs. soft shadow transitions, light falloff, subject-background separation, and candid source uncertainty.
5. **Colour & Tone** — Dominant hues, warm/cool palette interplay, colour harmony, tonal contrast, saturation appearance, and white-balance visual notes without fabricating Kelvin values.
6. **Photography Concepts** — Foundational photographic concepts illustrated in the frame, plain-language meanings, visual evidence, and practical learning takeaways.

---

## 3. Technical Architecture

| Layer | File(s) | Responsibility |
|---|---|---|
| **Local Upload & Signature Check** | `src/lib/image-validation.ts` | Enforces JPEG/PNG/WebP MIME allowlist, 20 MB cap, binary header magic bytes (`FF D8 FF`, PNG signature, `RIFF....WEBP`), real browser `Image` decoding, and safe `ObjectURL` lifecycle cleanup. |
| **Sanitized EXIF Extraction** | `src/lib/exif.ts` | Runs `exifr` strictly in browser memory with an explicit tag allowlist (`ALLOWED_EXIF_PICK_TAGS`), disabling GPS, IFD1 thumbnails, MakerNote, XMP, IPTC, ICC, and scrubbing sensitive keys via `SENSITIVE_TAG_KEY_REGEX`. |
| **Deterministic Pixel Engine** | `src/lib/image-metrics.ts` | Pure TypeScript computations across 256-bin R/G/B and Rec.709 luminance histograms ($0.2126R + 0.7152G + 0.0722B$), Shadows ($\le 63$), Midtones ($64\text{–}191$), Highlights ($\ge 192$), Near-Black ($\le 8$), Near-White ($\ge 247$), alpha-mask filtering (`alpha < 128`), and 3×3 Laplacian edge-contrast index. |
| **Local Canvas Preprocessing** | `src/lib/image-preprocess.ts` | Builds the 640 px working canvas copy for local metrics and creates a separate EXIF-stripped JPEG copy (`<= 1280 px`, `< 1 MB` target over neutral `#000000` background) without altering the original file. |
| **Server Request Validation** | `src/lib/explore-validation.ts` | Validates `2 MB` total payload ceiling, `data:image/jpeg;base64,...` signature + JPEG SOI bytes, `<= 1280 px` bounds, EXIF key allowlist + sensitive-key blocking, deterministic numeric ranges, 256-bin histogram bounds, and SHA-256 photo digest calculation. |
| **Educational Prompts & Schema** | `src/lib/explore-prompts.ts`, `src/lib/explore-schema.ts` | Consolidated neutral educator prompt + strict JSON runtime parser enforcing all six category structures, observation kinds (`visual_observation` \| `interpretation`), confidence tiers (`high` \| `moderate` \| `low`), concepts, takeaways, and explicit uncertainties. |
| **Groq Vision Service & Guards** | `src/lib/explore-vision.ts`, `src/lib/explore-rate-limiter.ts`, `src/lib/explore-route-handler.ts` | Dispatches 1 non-retried completion (`maxRetries: 0`, 35s timeout, `AbortSignal` support), enforces `5 req / 10 min` per-IP sliding window, concurrent duplicate lock (`409`), 5-minute TTL identical-photo response cache, and sanitized logging. |
| **API Endpoint** | `src/app/api/explore-photo/route.ts` | Node.js App Router endpoint (`runtime = "nodejs"`, `maxDuration = 60`, `Cache-Control: no-store, max-age=0`). |
| **Frontend Integration & UI** | `src/lib/explore-client.ts`, `src/lib/explore-state.ts`, `src/components/explore/*`, `src/app/explore/page.tsx` | State machine guarding explicit submission, visible privacy disclosure, `AbortController` cancellation, retryable error recovery preserving local photos, WAI-ARIA keyboard tab switching, and zero-dependency UI components. |

---

## 4. API Documentation (`POST /api/explore-photo`)

- **Runtime:** Node.js (`maxDuration = 60`), `Content-Type: application/json`, max body size `2 MB` (`MAX_EXPLORE_REQUEST_BYTES = 2 * 1024 * 1024`).
- **Configured Model:** Reads `process.env.GROQ_VISION_MODEL` (`qwen/qwen3.8-27b`) and `process.env.GROQ_API_KEY`. Never hardcodes model fallback if unset.

### Request Body (`ExplorePhotoRequestBody`)

```ts
{
  optimizedImage: {
    dataUrl: string;           // Strictly base64 "data:image/jpeg;base64,..." (FF D8 FF magic bytes, <= 1,550,000 chars)
    mimeType: "image/jpeg";
    width: number;             // 1..1280
    height: number;            // 1..1280
    byteSize: number;          // <= 1,100,000 bytes
    strippedMetadata: true;
  };
  exif?: SanitizedExifMetadata | null; // Optional; missing values normalized to "Not available"
  metrics: {
    originalWidth: number;
    originalHeight: number;
    aspectRatioLabel: string;
    analyzedWidth: number;
    analyzedHeight: number;
    opaquePixelCount: number;
    transparentPixelCount?: number;
    transparentPixelPct: number;
    meanLuminance: number;     // 0..255
    shadowDistributionPct: number;
    midtoneDistributionPct: number;
    highlightDistributionPct: number;
    nearBlackPixelPct: number;
    nearWhitePixelPct: number;
    histogram?: {              // Optional; if sent, each array must be exact length 256
      red?: number[];
      green?: number[];
      blue?: number[];
      luminance?: number[];
      analyzedOpaquePixels?: number;
    };
    edgeContrastHeuristic: {
      score: number;           // 0..100
      label: string;
    };
  };
}
```

### Successful Response (`200 OK`, `ExplorePhotoResponseBody`)

```ts
{
  model: string;                     // Configured GROQ_VISION_MODEL
  analyzedAt: string;                // ISO-8601 timestamp
  singleRequestConsolidated: true;
  privacyDisclosure: string;
  categories: {
    exposureLight: ExploreCategoryAnalysis;
    cameraScience: ExploreCategoryAnalysis;
    composition: ExploreCategoryAnalysis;
    lighting: ExploreCategoryAnalysis;
    colourTone: ExploreCategoryAnalysis;
    photographyConcepts: ExploreCategoryAnalysis;
  };
}
```

Each `ExploreCategoryAnalysis` contains:
- `title: string`
- `summary: string`
- `observations: Array<{ visibleObservation: string; interpretation: string; kind: "visual_observation" | "interpretation"; confidence: "high" | "moderate" | "low" }>`
- `technicalExplanation: string`
- `concepts: Array<{ name: string; meaning: string; appearanceInPhoto: string; whyItMatters: string }>`
- `learningTakeaway: string`
- `uncertainties: string[]`

### Error Responses (`ExplorePhotoErrorResponse`)

All errors return `{ error: string, code: ExplorePhotoErrorCode, retryAfterSeconds?: number }` with `Cache-Control: no-store, max-age=0`:

| HTTP Status | `code` | Cause |
|---|---|---|
| `400` | `INVALID_REQUEST` | Invalid JSON, missing fields/image, remote URL submitted, sensitive EXIF key sent, or out-of-bounds metrics/histogram |
| `405` | `INVALID_REQUEST` | HTTP method other than `POST` (`GET` rejected) |
| `409` | `DUPLICATE_IN_FLIGHT` | Identical photo from same IP currently processing |
| `413` | `PAYLOAD_TOO_LARGE` | Request body `> 2 MB` or encoded/decoded image exceeds ceilings |
| `415` | `UNSUPPORTED_MEDIA_TYPE` | Non-`application/json` header or non-JPEG container/bytes |
| `429` | `RATE_LIMITED` | Sliding window limit (`5 req / 10 min`) or upstream Groq HTTP 429 |
| `499` | `CLIENT_ABORTED` | Request cancelled cleanly via client `AbortSignal` |
| `502` | `INVALID_AI_RESPONSE` / `PROVIDER_AUTH_ERROR` | Malformed AI JSON, schema violation, or upstream 401/403 |
| `503` | `CONFIG_MISSING` / `PROVIDER_UNAVAILABLE` | Missing `GROQ_API_KEY`/`GROQ_VISION_MODEL` or upstream 5xx/connection error |
| `504` | `GATEWAY_TIMEOUT` | Vision inference exceeded timeout |

---

## 5. Privacy & Security Safeguards

- **Local Processing First:** Image validation, EXIF extraction, pixel histograms, and resizing stay inside browser RAM. Original photographs are never sent to ShutterWise AI servers or saved in `localStorage`.
- **Metadata Scrubbing:** EXIF GPS coordinates, camera serial numbers, owner/artist tags, comments, MakerNotes, XMP, IPTC, ICC profiles, and thumbnails are excluded at parse time locally and explicitly rejected server-side if submitted.
- **Explicit Transmission Disclosure:** Users see the **Your photograph and privacy** notice before submitting, clarifying that clicking **Analyse Photograph** transmits the resized EXIF-stripped JPEG copy to Groq for AI analysis and that Groq handles submitted images under its own applicable policies.
- **No Server Retention or Image Logging:** The server processes payloads transiently without disk/database writes and scrubs `data:image/...`, long base64 sequences, and API keys via `sanitizeErrorForLog()`.

---

## 6. Known Limitations

- **Supported Formats Only:** Supports browser-decoded JPEG, JPG, PNG, and WebP up to 20 MB; RAW camera files and HEIC/HEIF are not supported.
- **EXIF Availability:** Screenshots, stripped social exports, and many PNG/WebP files lack EXIF tags; missing fields display honestly as `"Not available"`.
- **Decoded sRGB Measurements:** Histograms, tonal splits, near-black/near-white percentages, and Laplacian edge contrast describe decoded 8-bit browser pixels rather than raw camera sensor dynamic range or verified optical focus accuracy.
- **Best-Effort Serverless Rate Limiting:** In-memory rate limits, concurrent locks, and short caches apply per Node.js serverless instance on Vercel Hobby rather than globally across ephemeral containers.
- **Groq Vision Live Inference & Network Dependency:** AI exploration requires network connectivity and valid server environment configuration; live `qwen/qwen3.8-27b` vision output was not executed in Milestones 1–5 to honor zero paid/live free-tier usage (all automated checks used deterministic mocks).

---

## 7. Manual Browser QA Checklist (For Interactive Review)

Because headless browser automation (`DevToolsActivePort`) was unavailable during automated verification, perform the checks below locally with `npm run dev` on `http://localhost:3000/explore`:

- [ ] **Uploads:** Test valid `.jpg`, `.jpeg`, `.png`, `.webp`, drag-and-drop, file picker, `.gif`/`.svg` rejection, `>20 MB` rejection, renamed non-image file rejection, photo replacement, and **Remove & Upload Another Photograph** reset.
- [ ] **Local Telemetry & Privacy:** Open DevTools **Network** tab before upload; confirm **0** `/api/explore-photo` calls run on file selection, EXIF renders `"Not available"` when absent, all 5 histogram tabs toggle smoothly, and **Your photograph and privacy** sits visibly above **Analyse Photograph**.
- [ ] **Mocked AI Exploration & Categories:** Using a DevTools fetch override or local mock on `POST /api/explore-photo`, verify loading UI + **Cancel**, verify 6 tabs switch cleanly with ArrowLeft/ArrowRight/Home/End keys and **0 extra network calls**, and confirm HTTP 429/500 error recovery preserves the uploaded image and histograms.
- [ ] **Responsive Layout:** Verify clean stacking and zero horizontal scroll at `1440×900`, `1280×720`, `768×1024`, and `390×844`.
