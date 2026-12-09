# ShutterWise AI

> **Understand Light. Master Your Camera. Capture Better.**

ShutterWise AI is an AI-powered photography learning platform designed to help beginners master camera settings, understand optical exposure, evaluate lighting quality, and troubleshoot shooting mistakes. Built around the core principle **"Explain the *Why*, not just the *What*,"** ShutterWise AI guides photographers transitioning from automatic smartphone mode to confident manual camera control.

---

## 1. Project Objectives

- **Demystify Exposure Mechanics:** Provide clear, intuitive mental models of how Aperture, Shutter Speed, and ISO interact optically.
- **Explain the *Why*:** Never present black-box camera numbers without teaching the optical principles, sensor tradeoffs, and ambient lighting conditions behind them.
- **Interactive Knowledge Engine:** Six comprehensive learning modules with real-world scenarios, settings breakdowns, common mistake corrections, and self-scoring knowledge checks.
- **Contextual AI Mentorship:** An integrated Groq-powered AI assistant (`openai/gpt-oss-20b`) capable of contextual advice directly from lessons and troubleshooting cards.
- **Provide Deterministic Tools:** Supply precision exposure calculators ($EV_{100}$ and reciprocity) using verified optical formulas rather than fabricated AI math.
- **Zero-Cost Architecture:** Maintain ₹0 development and operational infrastructure costs by leveraging modern serverless runtimes and free-tier cloud AI services.

---

## 2. Platform Features & Phase Status

| Feature | Description | Status |
|---|---|---|
| **Frontend Foundation** | Premium dark-themed UI, responsive navbar, footer, and modern route views. | **Completed (Phase 1)** |
| **AI Photography Mentor** | Conversational tutor powered by Groq (`openai/gpt-oss-20b`) with 6-part troubleshooting. | **Completed (Migrated to Groq)** |
| **Knowledge Engine** | 6 deep-dive modules (ISO, Aperture, Shutter, Triangle, Lighting, Troubleshooting) with quizzes. | **Completed (Phase 3)** |
| **Interactive Exposure Calculator & Visual Learning** | Deterministic $EV_{100}$, ISO-adjusted $EV$, A/B stop comparison, reciprocity equivalents, and visual photography slide integration. | **Completed (Phase 4)** |
| **Camera Settings Guide** | Starting baseline presets for Portraits, Landscapes, Street, Night, Sports, and Indoors. | **Completed (Phase 3)** |
| **Photography Genres, Composition & Focus** | 8 photography genre modules, 8 visual composition lessons with interactive grid overlays, 7 autofocus/depth techniques, and a 15-question image-based quiz. | **Completed (Phase 5)** |
| **Lighting Mastery** | 9 interactive lighting learning modules, 2D studio setup simulator, Kelvin slider lab, modifier comparisons, 8 practical challenges, and an 18-question quiz. | **Completed (Phase 6)** |
| **Explore This Photograph** | Browser-local EXIF & pixel telemetry workbench + optional single-request 6-category Groq Vision exploration (`POST /api/explore-photo`). | **Completed (Milestones 1–5)** |
| **Lesson Progress & Quiz Tracking** | Client-side persistence (`localStorage`) tracking completed optical lessons, Phase 5 tracks, Phase 6 (`9` learning modules + `8` challenges), separate quiz score records, and cumulative quiz attempts cleanly. | **Completed (Phases 3–6)** |

---

## 3. Technology Stack

- **Framework:** [Next.js](https://nextjs.org/) 16 (App Router, Server Components & SSG)
- **Library:** [React](https://react.js.org/) 19
- **Language:** [TypeScript](https://www.typescriptlang.org/) 5 (Strict mode)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) v4 (`@tailwindcss/postcss`)
- **AI Engine:** [Groq SDK](https://www.npmjs.com/package/groq-sdk) (`openai/gpt-oss-20b` for AI Mentor chat, `qwen/qwen3.8-27b` for Explore This Photograph vision)
- **EXIF Metadata:** [`exifr`](https://www.npmjs.com/package/exifr) (client-side sanitized extraction)
- **Code Quality:** [ESLint](https://eslint.org/) 9 with `eslint-config-next`
- **Hosting / Runtime:** [Vercel](https://vercel.com/) Hobby Serverless (`maxDuration: 60`)

---

## 4. Getting Started & Installation

### Prerequisites
- **Node.js:** v20.x or v22.x (Recommended: v22.17.0)
- **npm:** v10.x (Recommended: 10.9.2)

### Installation
Clone the repository and install dependencies:

```bash
git clone https://github.com/sivaguru200529/shutterwise-ai.git
cd ShutterWise-AI
npm install
```

### Environment Configuration
Copy `.env.example` to `.env.local` and configure your Groq API key:

```bash
cp .env.example .env.local
```

Inside `.env.local`:
```env
# Obtain your free API key from Groq Console: https://console.groq.com/keys
GROQ_API_KEY=your_actual_groq_api_key_here
GROQ_MODEL=openai/gpt-oss-20b
GROQ_VISION_MODEL=qwen/qwen3.8-27b
```

- `GROQ_API_KEY`: Server-side Groq credential (never exposed to browser code or `NEXT_PUBLIC_`).
- `GROQ_MODEL`: Chat model for the AI Photography Mentor (`POST /api/chat`).
- `GROQ_VISION_MODEL`: Vision model for Explore This Photograph (`POST /api/explore-photo`). Must be configured explicitly (no silent fallback).

> **Note:** Never commit `.env.local` or expose `GROQ_API_KEY` to client-side code.

---

## 5. Local Development & Verification

Start the Next.js development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your web browser.

### Verification Scripts
To verify code quality, types, and build integrity:

```bash
# Run exposure calculator, Phase 5, Phase 6, and Explore unit/integration tests
node --experimental-strip-types --test tests/calculator.test.mjs tests/phase5.test.mjs tests/phase6.test.mjs tests/explore.test.mjs tests/explore-vision.test.mjs tests/explore-client.test.mjs

# Type-check with TypeScript
npx tsc --noEmit

# Lint code with ESLint
npm run lint

# Compile production build
npm run build
```

---

## 6. Architecture & Groq AI Integration

### AI Inference Architecture
- **Provider:** Groq Cloud LPU™ Inference Engine
- **SDK:** `groq-sdk`
- **Default Model:** `openai/gpt-oss-20b` (configurable via `GROQ_MODEL`)
- **Serverless API Route:** `POST /api/chat`
- **Request Timeout:** 25 seconds with client-safe timeout error responses (`GATEWAY_TIMEOUT`, 504)
- **Rate Limiting:** Best-effort sliding window IP throttling (15 req/min)
- **Payload Protection:** 10 KB max request body, 500-character input cap, and client system-role injection prevention
- **Error Handling:** Graceful status code mapping without exposing internal headers, API keys, or stack traces

### Available Application Routes:
- `/` — Modernized Landing Page (Hero, Viewfinder HUD, Core Elements, CTAs)
- `/learn` — Photography Knowledge Hub Dashboard with Curriculum Progress Tracker
- `/learn/iso` — Module 1: ISO Sensitivity & Sensor Signal Gain
- `/learn/aperture` — Module 2: Aperture, Depth of Field & Bokeh
- `/learn/shutter-speed` — Module 3: Shutter Speed & Motion Control
- `/learn/exposure-triangle` — Module 4: The Exposure Triangle & Reciprocity
- `/learn/lighting-fundamentals` — Module 5: Quality, Direction & Color Temperature
- `/learn/photography-troubleshooting` — Module 6: 10-Point Diagnostic Troubleshooting
- `/learn/genres` — Phase 5 Photography Genres Hub (8 Disciplines)
- `/learn/genres/[genre]` — Dedicated lessons for Portrait, Landscape, Street, Wildlife, Macro, Architecture, Sports & Food Photography
- `/learn/composition` — Phase 5 Composition Principles Hub (8 Visual Rules)
- `/learn/composition/[technique]` — Interactive Grid Overlay Lessons (Rule of Thirds, Leading Lines, Symmetry & Patterns, Natural Framing, Negative Space, Golden Ratio, Depth Layering, Visual Balance)
- `/learn/focus` — Focus Modes, Tracking & Background Separation Explorer (`AF-S`, `AF-C`, `MF`, Area Modes, Eye Tracking, DOF & Separation)
- `/learn/quiz` — Interactive 15-Question Image & Scenario Photography Quiz with Score Breakdown
- `/learn/lighting` — Phase 6 Lighting Mastery Hub & Progress Dashboard
- `/learn/lighting/fundamentals` — 6 Light Properties, Hard vs. Soft Size Law & 10 Directional SVG Diagrams
- `/learn/lighting/natural-light` — Golden Hour, Blue Hour, Midday, Overcast & Window Lighting + Comparison Lab
- `/learn/lighting/artificial-light` — Speedlights, Studio Strobes, Continuous LEDs, Ring Lights & Control Gear
- `/learn/lighting/modifiers` — Interactive 7-Modifier Comparison (Softbox, Umbrella, Reflector, Diffuser, Grid, Snoot, Beauty Dish)
- `/learn/lighting/simulator` — Interactive 2D Studio Lighting Setup Simulator
- `/learn/lighting/portrait-setups` — One-Light Patterns (Rembrandt, Loop, Butterfly, Split, Side) & Multi-Light Studio Roles
- `/learn/lighting/genres` — Lighting Strategy Across All 8 Photography Genres (Extending Phase 5)
- `/learn/lighting/white-balance` — Color Temperature Presets & Interactive Kelvin Preview (1,800K–9,000K)
- `/learn/lighting/flash` — Flash Photography Fundamentals (TTL, Manual, FEC, Bounce vs. Direct, Sync Speed & HSS)
- `/learn/lighting/challenges` — 8 Persistent Practical Lighting Challenges with Checklists
- `/learn/lighting/quiz` — Interactive 18-Question Lighting Quiz across 9 Categories
- `/calculator` — Interactive Exposure Calculator ($EV_{100}$, ISO-Adjusted EV, A/B Stop Comparison & Visual Learning)
- `/explore` — Explore This Photograph Workbench (Browser-Local EXIF & Histogram Telemetry + Consolidated 6-Category Vision Exploration)
- `/recommendations` — Filterable Camera Settings Preset Guide with Lens Recommendations
- `/chat` — Interactive AI Mentor with intelligent conversation scrolling and retry deduplication
- `/api/chat` — Secure serverless Groq endpoint with rate limiting and timeout guards
- `/api/explore-photo` — Node.js consolidated vision exploration endpoint (`POST`, 2 MB payload limit, `maxRetries: 0`)

---

## 7. Phase 4 — Interactive Exposure Calculator & Visual Learning

### New Features
- **Interactive Camera Settings Controls (`src/components/calculator/CameraDialControls.tsx`):**
  - **ISO Control:** Full-stop selector (`ISO 100` – `ISO 6400`) with synchronized range slider, gain brightness notes, noise risk explanations, and conditional visual slots.
  - **Aperture Control:** Full-stop f-number selector (`f/1.4` – `f/22`) with physical entrance-pupil opening indicator, inverse f-number explanation, depth-of-field & bokeh breakdowns, and mapped aperture slides.
  - **Shutter Speed Control:** 19-stop duration selector (`1/8000s` – `30 seconds`) with fast/slow step controls, motion freeze vs. motion blur guidance, and mapped freeze/long-exposure slides.
- **Calculated EV Panel (`src/components/calculator/CalculatedEvPanel.tsx`):** Distinct readouts separating optical `EV₁₀₀` from `ISO-adjusted EV`, matched real-world scene luminance descriptions, interactive 1-click reciprocal equivalence presets, and contextual *Ask AI Mentor* handoff.
- **Reference Baseline & Exposure Comparison (`src/components/calculator/ExposureComparisonSection.tsx`):** Save current dial settings as Reference, modify parameters, inspect exact total and per-dial stop deltas (Aperture, Shutter, ISO), restore saved baselines, or reset defaults cleanly.
- **Underexposure / Correct Exposure / Overexposure Examples (`src/components/calculator/ExposureExamplesSection.tsx`):** Actionable recovery advice for dark, balanced, and highlight-clipped images paired with brightness comparison visuals.
- **Learn Visually Gallery (`src/components/calculator/LearnVisuallySection.tsx`):** Filterable showcase built on the reusable `<PhotographyLearningImage />` component (`src/components/photography/PhotographyLearningImage.tsx`).

### Deterministic Exposure Calculation Formulas (`src/lib/calculator.ts`)
All optical math runs deterministically in strict TypeScript with zero LLM involvement:

1. **Standard Exposure Value at ISO 100 ($EV_{100}$):**
   $$EV_{100} = \log_2\left(\frac{N^2}{t}\right)$$
   Where $N$ is the lens aperture f-number ($N > 0$) and $t$ is shutter duration in seconds ($t > 0$).

2. **ISO-Adjusted Exposure Value (Scene Luminance EV):**
   $$EV = EV_{100} - \log_2\left(\frac{\text{ISO}}{100}\right)$$

3. **Exposure Difference in Stops (Setting 2 vs. Reference Setting 1):**
   $$\Delta EV = \log_2\left(\left(\frac{t_2}{t_1}\right) \times \left(\frac{N_1}{N_2}\right)^2 \times \left(\frac{\text{ISO}_2}{\text{ISO}_1}\right)\right)$$
   - Positive $\Delta EV$: brighter exposure relative to reference ($2^{\Delta EV}\times$ relative exposure light).
   - Negative $\Delta EV$: darker exposure relative to reference.
   - Simplified comparison assuming constant scene illumination and unchanged capture conditions.

### Photography Image Assets (`public/images/photography/`)
Server-side asset resolution (`src/lib/visual-assets.ts`) checks `public/images/photography/` for canonical filenames first and maps available PowerPoint slide assets cleanly while rendering non-breaking conditional slots for pending filenames:

| Concept Slot | Canonical Filename | Currently Mapped Asset / Status |
|---|---|---|
| Aperture f-Stop Scale | `aperture-fstop-opening-scale.png` | `Aperture shutter (1)-6.jpg` |
| Physical Lens Iris | `Aperture shutter (1)-5.jpg` | `Aperture shutter (1)-5.jpg` |
| Aperture Light Volume | `Aperture shutter (1)-8.jpg` | `Aperture shutter (1)-8.jpg` |
| Aperture Depth of Field | `aperture-depth-of-field-comparison.jpeg` | `Aperture shutter (1)-9.jpg` |
| Aperture Exposure Stops | `aperture-exposure-stops-illustration.png` | `Aperture shutter (1)-10.jpg` |
| Low-Light Aperture Comparison | `aperture-low-light-comparison.png` | `Aperture shutter (1)-11.jpg` |
| Shallow vs. Deep DoF | `depth-of-field-shallow-vs-deep.png` | `Aperture shutter (1)-12.jpg` |
| Fast Shutter Motion Freeze | `Aperture shutter (1)-18.jpg` | `Aperture shutter (1)-18.jpg` |
| Slow Shutter Long Exposure | `Aperture shutter (1)-43.jpg` | `Aperture shutter (1)-43.jpg` |
| Exposure Brightness Comparison | `exposure-brightness-comparison.jpeg` | `Aperture shutter (1)-66.jpg` |
| ISO Field Trade-offs | `Aperture shutter (1)-46.jpg`, `-47.jpg` | `Aperture shutter (1)-46.jpg`, `-47.jpg` |
| Aperture Bokeh & Daffodil DoF | `Aperture shutter (1)-17.jpg`, `-22.jpg`, `-23.jpg` | `Aperture shutter (1)-17.jpg`, `-22.jpg`, `-23.jpg` |
| Deferred Named Assets (not shown as empty UI cards) | `iso-sensitivity-comparison.jpeg`, `iso-noise-comparison.jpeg`, `exposure-triangle-diagram.jpeg`, `standard-exposure-stops-scale.jpeg`, `aperture-reference-chart.png` | Auto-resolved if added to `public/images/photography/` |

---

## 8. Phase 5 — Photography Genres, Composition & Focus Learning

### New Learning Modules & Components
- **Photography Genres (`src/data/photography/genres.ts`, `src/components/learning/GenreLessonView.tsx`):** Eight complete discipline lessons covering definitions, defining characteristics, environment-responsive camera baselines (avoiding single hardcoded presets), gear/lighting/composition strategy, common mistakes + fixes, field exercises, and contextual `/chat?prompt=...` deep links.
- **Visual Composition (`src/data/photography/composition.ts`, `src/components/learning/CompositionLessonView.tsx`):** Eight composition techniques paired with authentic photographs and interactive toggleable SVG overlays (`rule-of-thirds`, `golden-ratio`, `leading-lines`, `symmetry`) inside `SafePhotographyImage` (`src/components/photography/SafePhotographyImage.tsx`).
- **Focus & Camera Techniques (`src/data/photography/focus.ts`, `src/components/learning/FocusGuideView.tsx`):** Interactive tab spotlight and side-by-side matrix comparing Single Autofocus (`AF-S`), Continuous Autofocus (`AF-C`), Manual Focus (`MF`), AF Area selection, Subject/Eye Tracking, Depth of Field geometry, and Background Separation.
- **Interactive Photography Quiz (`src/data/photography/quiz-phase5.ts`, `src/components/learning/InteractivePhotographyQuiz.tsx`):** 15-question filterable assessment featuring visual genre/composition image identification, immediate feedback, optical explanations, topic breakdowns, missed-question review, and retry flows.
- **Learning Progress & Quiz Scores (`src/lib/progress.ts`, `src/components/learning/ProgressIndicator.tsx`, `src/components/learning/Phase5CurriculumTracks.tsx`):** Extends `localStorage` tracking across Core Optics (`6`), Genres (`8`), Composition (`8`), Focus (`1`), and best quiz scores cleanly without backend infrastructure.

### Genre Photography Assets & Attribution
All genre visual assets are stored locally under `public/images/photography/genres/` with fallback support (`onError` -> deck optical reference slide) and complete licensing records in [`docs/ASSET-ATTRIBUTION.md`](docs/ASSET-ATTRIBUTION.md) and [`src/data/photography/asset-manifest.ts`](src/data/photography/asset-manifest.ts).

---

## 9. Phase 6 — Lighting Mastery

### Overview & Modules Implemented
- **Data Architecture (`src/types/lighting.ts`, `src/data/lighting/`):**
  - `fundamentals.ts`: Six core properties of light, Apparent Light-Size Hard vs. Soft optics, and ten lighting directions (`front`, `side`, `split`, `rembrandt`, `loop`, `butterfly`, `backlighting`, `rim`, `top`, `underlighting`).
  - `natural-artificial.ts`: Golden Hour, Blue Hour, Midday Sunlight, Overcast Sky, Window Lighting, 4-scene Natural Comparison Lab, 11 artificial sources/modifiers, and 7 interactive modifier comparisons emphasizing physical size & distance dependencies.
  - `simulator-engine.ts`: Deterministic 2D conceptual lighting analysis calculating inverse-square brightness falloff, contrast tiers, fill lift with opposite reflector bounce, and Kelvin tint labels without external 3D libraries.
  - `portrait-genres-flash-wb.ts`: One-light & multi-light portrait guides, lighting extensions across all 8 Phase 5 photography genres, approximate Kelvin scale presets (`~1,800K`–`~7,500K`) with warm-to-cool preview evaluation, and Flash Sync / HSS dual-exposure control.
  - `challenges.ts` & `quiz-phase6.ts`: Eight practical exercises with persistent checklists (`shutterwise_phase6_completed_v1`, `shutterwise_phase6_checklists_v1`) and 18 unambiguous questions across 9 lighting categories.
- **Interactive Components (`src/components/lighting/`, `src/components/learning/Phase6CurriculumTrack.tsx`):**
  - `InteractiveLightingSimulator.tsx` & `LightingDiagramSvg.tsx` — 2D overhead camera-subject-light SVG diagram, shadow softness/fallback modeling preview, presets, reflector switch, and intensity/distance controls.
  - `DirectionsExplorer.tsx`, `ModifiersExplorer.tsx`, `KelvinSimulator.tsx`, `LightingChallengesBoard.tsx`, and `InteractiveLightingQuiz.tsx` (filtering, category-wise score breakdown, incorrect-answer review, cumulative attempts tracking).
- **AI Lighting Mentor Integration (`src/lib/system-prompt.ts`, `src/app/chat/page.tsx`):** Reuses the existing Groq `openai/gpt-oss-20b` `/api/chat` route (keeping API key strictly server-side) with Phase 6 lighting guidance emphasizing trade-offs and non-universal setups.
- **Asset Sourcing & Attribution:** Phase 6 photographs stored under `public/images/photography/lighting/` are documented alongside reused Phase 4–5 assets and inline SVG diagrams in [`docs/ASSET-ATTRIBUTION.md`](docs/ASSET-ATTRIBUTION.md).

---

## 10. Explore This Photograph

> Detailed technical specs, schema definitions, error tables, and manual browser QA checklist live in [`docs/EXPLORE_THIS_PHOTOGRAPH.md`](docs/EXPLORE_THIS_PHOTOGRAPH.md).

### Feature Overview & Six Exploration Categories
Users upload a JPEG, JPG, PNG, or WebP photograph (up to 20 MB) to inspect sanitized EXIF tags, interactive RGB & Rec.709 luminance histograms, tonal zone splits, and an edge-contrast heuristic locally inside their browser. After reviewing a prominent privacy disclosure and clicking **Analyse Photograph**, the backend runs **one consolidated Groq Vision request** (`POST /api/explore-photo`) returning neutral, non-judgmental educational insights across six cached tabs:

1. **Exposure & Light**
2. **Camera Science**
3. **Composition**
4. **Lighting**
5. **Colour & Tone**
6. **Photography Concepts**

### Architecture & API Highlights (`POST /api/explore-photo`)
- **Browser Processing (`src/lib/image-*.ts`, `src/lib/exif.ts`):** Validates binary magic bytes and real pixel decoding, strips GPS/serial/owner/MakerNote metadata, computes deterministic 8-bit sRGB pixel measurements on a 640 px sample canvas, and builds a separate metadata-stripped JPEG (`<= 1280 px`, `< 1 MB` target) held strictly in RAM.
- **Backend Endpoint (`src/app/api/explore-photo/route.ts`, `src/lib/explore-*.ts`):** Enforces Node.js runtime (`maxDuration = 60`), `2 MB` max body size, `application/json`, `data:image/jpeg;base64,...` SOI verification, per-IP rate limiting (`5 req / 10 min`), concurrent duplicate locks (`409`), 5-min TTL response cache, `maxRetries: 0`, 35s timeout, `Cache-Control: no-store`, and strict 6-category JSON validation before responding.
- **Privacy & Known Limitations:** No original files or base64 blobs are stored in `localStorage` or persisted/logged on servers. Clicking **Analyse Photograph** transmits the resized EXIF-stripped JPEG copy to Groq under Groq's applicable policies. RAW/HEIC images are unsupported, missing EXIF shows `"Not available"`, pixel metrics describe decoded 8-bit sRGB images rather than raw sensor values, and live `qwen/qwen3.8-27b` inference remains unexecuted across Milestones 1–5 (verified using mocked provider responses).

---

## 11. Screenshots & Browser Testing Notes

> Run `npm run dev` and open `http://localhost:3000/calculator` in a desktop or mobile browser to view the interactive Exposure Calculator workbench. Place captured desktop and mobile screenshots under `docs/screenshots/` to embed them below:

| View | Recommended Path | Description |
|---|---|---|
| **Calculator Controls & Live EV** | `docs/screenshots/calculator-controls-ev.png` | Section 1–3 dials, sliders, `EV₁₀₀`, `ISO-Adjusted EV`, and Reciprocal Presets |
| **Exposure Comparison (A/B)** | `docs/screenshots/calculator-comparison.png` | Reference baseline vs. active settings stop-difference breakdown |
| **Brightness & Visual Learning** | `docs/screenshots/calculator-visual-learning.png` | Underexposed / Correct / Overexposed cards and *Learn Visually* gallery |
| **Mobile Responsive View** | `docs/screenshots/calculator-mobile.png` | Stacked responsive layout at 375px viewport width |
