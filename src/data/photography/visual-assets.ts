export type VisualAssetCategory = "aperture" | "shutter" | "iso" | "exposure" | "lighting";

export type ResolvedAssetSourceKind = "canonical" | "mapped-slide" | "pending-slot";

export interface VisualAssetDefinition {
  id: string;
  category: VisualAssetCategory;
  title: string;
  explanation: string;
  caption: string;
  altText: string;
  canonicalFilename: string;
  fallbackSlideFilename?: string;
  /** Default intrinsic dimensions matching the slide aspect ratio */
  intrinsicWidth: number;
  intrinsicHeight: number;
  /** Shown inside a clean conditional slot when neither canonical nor fallback asset exists on disk */
  pendingNote: string;
  /** Section hint for organizing Learn Visually vs contextual slots */
  phaseScope: "phase-4" | "phase-6";
}

export interface ResolvedVisualAsset extends VisualAssetDefinition {
  available: boolean;
  resolvedSrc: string | null;
  resolvedFilename: string | null;
  sourceKind: ResolvedAssetSourceKind;
}

export const PHOTOGRAPHY_VISUAL_ASSETS: readonly VisualAssetDefinition[] = [
  // === APERTURE & EXPOSURE ===
  {
    id: "aperture-fstop-opening-scale",
    category: "aperture",
    title: "F-Stop Opening Diameter Scale",
    explanation:
      "Smaller f-numbers (like f/1.4 or f/2) correspond to larger physical diaphragm openings, letting more light strike the sensor per second. Larger f-numbers (like f/8 or f/16) constrict the opening.",
    caption: "White circles on a dark gray band illustrating relative aperture entrance pupil diameters from f/1.4 down to f/8.",
    altText: "Diagram showing white circles decreasing in diameter from f/1.4 down to f/8 on a dark gray bar.",
    canonicalFilename: "aperture-fstop-opening-scale.png",
    fallbackSlideFilename: "Aperture shutter (1)-6.jpg",
    intrinsicWidth: 3000,
    intrinsicHeight: 2250,
    pendingNote: "Awaiting aperture-fstop-opening-scale.png in public/images/photography/.",
    phaseScope: "phase-4",
  },
  {
    id: "aperture-iris-mechanism",
    category: "aperture",
    title: "Physical Lens Iris Blades (Open vs. Stopped Down)",
    explanation:
      "Inside the lens barrel, overlapping metal blades open wide at low f-numbers and close into a tighter polygon at higher f-numbers to regulate photon volume.",
    caption: "Two stacked close-up photographs of a Pentacon 50mm f/1.8 lens showing its wide-open iris (1) above a stopped-down opening (2).",
    altText: "Two close-up photographs of a Pentacon 50mm f/1.8 camera lens showing its aperture iris wide open versus closed down.",
    canonicalFilename: "Aperture shutter (1)-5.jpg",
    fallbackSlideFilename: "Aperture shutter (1)-5.jpg",
    intrinsicWidth: 3000,
    intrinsicHeight: 2250,
    pendingNote: "Physical lens iris demonstration photo.",
    phaseScope: "phase-4",
  },
  {
    id: "aperture-light-volume-comparison",
    category: "aperture",
    title: "Capturing Different Amounts of Light",
    explanation:
      "Changing only aperture while keeping shutter speed and ISO locked dramatically alters exposure brightness—wide apertures admit torrents of light while narrow apertures restrict it.",
    caption: "Three side-by-side beach lifeguard tower photos contrasting Large (overexposed), Medium (balanced), and Small (underexposed) apertures.",
    altText: "Three side-by-side photographs of a beach lifeguard stand showing bright overexposure with a large aperture, balanced light with a medium aperture, and dark underexposure with a small aperture.",
    canonicalFilename: "Aperture shutter (1)-8.jpg",
    fallbackSlideFilename: "Aperture shutter (1)-8.jpg",
    intrinsicWidth: 3000,
    intrinsicHeight: 2250,
    pendingNote: "Aperture light volume visual.",
    phaseScope: "phase-4",
  },
  {
    id: "aperture-depth-of-field-comparison",
    category: "aperture",
    title: "Depth of Field Comparison (Shallow vs. Deep)",
    explanation:
      "Beyond brightness, aperture governs the depth of the sharp focus zone. Wide openings melt foreground/background details away, whereas small openings render front-to-back textures clearly.",
    caption: "Wooden lizard carving photographed with a Large aperture (blurred table background) versus a Small aperture (front-to-back clarity).",
    altText: "Side-by-side photos of a wooden figurine showing soft background blur at a large aperture and sharp focus from front to tail at a small aperture.",
    canonicalFilename: "aperture-depth-of-field-comparison.jpeg",
    fallbackSlideFilename: "Aperture shutter (1)-9.jpg",
    intrinsicWidth: 3000,
    intrinsicHeight: 2250,
    pendingNote: "Awaiting aperture-depth-of-field-comparison.jpeg in public/images/photography/.",
    phaseScope: "phase-4",
  },
  {
    id: "aperture-exposure-stops-illustration",
    category: "aperture",
    title: "How Each Full-Stop Aperture Shift Alters Exposure",
    explanation:
      "Moving one full f-stop (such as f/4 to f/5.6) halves the light hitting the sensor unless compensated by shutter speed or ISO.",
    caption: "Six pineapple panels spanning f/2.8, f/4, f/5.6, f/8, f/11, and f/16 showing progressively darker exposure when shutter/ISO stay locked.",
    altText: "Six-panel pineapple illustration depicting progressively darker exposure across f/2.8, f/4, f/5.6, f/8, f/11, and f/16 with corresponding lens iris icons.",
    canonicalFilename: "aperture-exposure-stops-illustration.png",
    fallbackSlideFilename: "Aperture shutter (1)-10.jpg",
    intrinsicWidth: 3000,
    intrinsicHeight: 2250,
    pendingNote: "Awaiting aperture-exposure-stops-illustration.png in public/images/photography/.",
    phaseScope: "phase-4",
  },
  {
    id: "aperture-low-light-comparison",
    category: "aperture",
    title: "Using Larger Apertures at Night",
    explanation:
      "In dark scenes, wider apertures (f/2.8–f/4) capture bright handheld exposures while still letting you keep ISO lower than stopped-down settings allow.",
    caption: "Night cityscape progression from f/2.8 to f/16 alongside notes comparing portrait bokeh against deep landscape aperture choices.",
    altText: "Six night cityscape illustrations labeled f/2.8 through f/16 demonstrating brighter low-light exposure at wider openings.",
    canonicalFilename: "aperture-low-light-comparison.png",
    fallbackSlideFilename: "Aperture shutter (1)-11.jpg",
    intrinsicWidth: 3000,
    intrinsicHeight: 2250,
    pendingNote: "Awaiting aperture-low-light-comparison.png in public/images/photography/.",
    phaseScope: "phase-4",
  },
  {
    id: "depth-of-field-shallow-vs-deep",
    category: "aperture",
    title: "Shallow vs. Large Depth of Field (f/2.8 vs. f/16)",
    explanation:
      "Portraits frequently use wide apertures around f/2.8 to isolate subjects from distant trees or crowds, while landscapes often stop down to f/11–f/16 to resolve both near and far elements.",
    caption: "Comparison graphic contrasting blurred distant pine trees at f/2.8 against crisp foreground cactus and background trees at f/16.",
    altText: "Comparison graphic contrasting shallow depth of field at f/2.8 (blurred background trees) against large depth of field at f/16 (sharp background trees).",
    canonicalFilename: "depth-of-field-shallow-vs-deep.png",
    fallbackSlideFilename: "Aperture shutter (1)-12.jpg",
    intrinsicWidth: 3000,
    intrinsicHeight: 2250,
    pendingNote: "Awaiting depth-of-field-shallow-vs-deep.png in public/images/photography/.",
    phaseScope: "phase-4",
  },
  {
    id: "aperture-bokeh-subject-isolation",
    category: "aperture",
    title: "Wide Aperture Subject Isolation & Smooth Bokeh",
    explanation:
      "Using a wide aperture on a sunlit flower separates the bright foreground bird sharply from distant foliage, turning background leaves into smooth optical bokeh.",
    caption: "Yellow goldfinch perched on a sunflower cleanly isolated against a soft green out-of-focus background.",
    altText: "Photograph of a yellow goldfinch on a sunflower isolated against a creamy blurred green backdrop.",
    canonicalFilename: "Aperture shutter (1)-17.jpg",
    fallbackSlideFilename: "Aperture shutter (1)-17.jpg",
    intrinsicWidth: 3000,
    intrinsicHeight: 2250,
    pendingNote: "Wide-aperture subject separation photograph.",
    phaseScope: "phase-4",
  },
  {
    id: "aperture-shallow-fast-daffodils",
    category: "aperture",
    title: "f/5.6 Large Aperture & Fast Shutter Comparison",
    explanation:
      "Pair this frame with the f/32 counterpart below: f/5.6 admits far more light per second (allowing a fast shutter speed) while softly blurring distant grass behind the flowers.",
    caption: "Presentation example labeled 'F/5.6 – Large Aperture and Fast Shutter Speed' with blurred background blades behind white daffodils.",
    altText: "White daffodils sharply focused in the foreground with the grassy background softly out of focus at f/5.6.",
    canonicalFilename: "Aperture shutter (1)-23.jpg",
    fallbackSlideFilename: "Aperture shutter (1)-23.jpg",
    intrinsicWidth: 3000,
    intrinsicHeight: 2250,
    pendingNote: "f/5.6 field example photo.",
    phaseScope: "phase-4",
  },
  {
    id: "aperture-small-slow-daffodils",
    category: "aperture",
    title: "f/32 Small Aperture & Slow Shutter Comparison",
    explanation:
      "Stopping way down to a tiny pinhole aperture requires a much slower shutter speed for the same brightness while extending focus depth deep into the background foliage.",
    caption: "Presentation example labeled 'F/32 – Small Aperture and Slow Shutter Speed' showing crisp background grass blades behind daffodils.",
    altText: "White daffodils with visible detailed grass blades in the background demonstrating deep depth of field at f/32.",
    canonicalFilename: "Aperture shutter (1)-22.jpg",
    fallbackSlideFilename: "Aperture shutter (1)-22.jpg",
    intrinsicWidth: 3000,
    intrinsicHeight: 2250,
    pendingNote: "f/32 field example photo.",
    phaseScope: "phase-4",
  },
  {
    id: "aperture-reference-chart",
    category: "aperture",
    title: "Aperture f-Stop Reference Chart",
    explanation:
      "Full visual cheat sheet connecting f-stop numbers, physical opening size, light transmission stops, and depth of field behavior.",
    caption: "Reference chart mapping f-stop progression to brightness and depth of field.",
    altText: "Aperture reference chart illustrating f-stop values, opening sizes, and depth of field effects.",
    canonicalFilename: "aperture-reference-chart.png",
    intrinsicWidth: 3000,
    intrinsicHeight: 2250,
    pendingNote: "Conditional slot ready — add aperture-reference-chart.png to public/images/photography/ to display automatically.",
    phaseScope: "phase-4",
  },

  {
    id: "focal-length-perspective-compression",
    category: "aperture",
    title: "Focal Length Compression: 24mm to 300mm",
    explanation:
      "Stepping back and zooming in from 24mm to 300mm enlarges distant background structures relative to the foreground subject, compressing perceived depth and isolating geometry.",
    caption: "Optical comparison across 24mm, 70mm, 135mm, and 300mm illustrating background magnification and perspective compression.",
    altText: "Side-by-side photography slide showing portrait framing at 24mm, 70mm, 135mm, and 300mm demonstrating background compression.",
    canonicalFilename: "Aperture shutter (1)-59.jpg",
    fallbackSlideFilename: "Aperture shutter (1)-59.jpg",
    intrinsicWidth: 3000,
    intrinsicHeight: 2250,
    pendingNote: "Focal length perspective compression slide.",
    phaseScope: "phase-4",
  },
  // === SHUTTER SPEED ===
  {
    id: "shutter-motion-freeze-example",
    category: "shutter",
    title: "High-Speed Shutter: Freezing Action Mid-Air",
    explanation:
      "Fast shutter durations (1/1000s to 1/4000s) slice exposure time so briefly that fast-moving wildlife is captured suspended without motion trails.",
    caption: "Leaping squirrel frozen sharply mid-air using a fast shutter speed and wide aperture background separation.",
    altText: "Photograph of a red squirrel leaping cleanly frozen mid-air against a softly blurred woodland background.",
    canonicalFilename: "Aperture shutter (1)-18.jpg",
    fallbackSlideFilename: "Aperture shutter (1)-18.jpg",
    intrinsicWidth: 3000,
    intrinsicHeight: 2250,
    pendingNote: "Fast shutter motion-freeze example.",
    phaseScope: "phase-4",
  },
  {
    id: "shutter-motion-blur-example",
    category: "shutter",
    title: "Slow Shutter Speed (5 Seconds): Intentional Motion Ghost",
    explanation:
      "Extended shutter durations accumulate light continuously on a tripod. Completely still subjects stay razor-sharp while anything moving becomes translucent blur.",
    caption: "Five-second tripod exposure at base ISO capturing a still portrait while a brief passerby renders as a ghost silhouette.",
    altText: "Long-exposure portrait where a seated man is sharp and clean while a person stepping briefly through frame appears semi-transparent.",
    canonicalFilename: "Aperture shutter (1)-43.jpg",
    fallbackSlideFilename: "Aperture shutter (1)-43.jpg",
    intrinsicWidth: 3000,
    intrinsicHeight: 2250,
    pendingNote: "Long shutter speed motion-blur demonstration.",
    phaseScope: "phase-4",
  },

  // === ISO ===
  {
    id: "iso-sensitivity-comparison",
    category: "iso",
    title: "ISO Sensitivity Progression (ISO 100 to ISO 6400)",
    explanation:
      "Increasing ISO doubles digital sensor gain every full stop, brightening dark exposures when aperture is already wide open and shutter speed cannot safely drop further.",
    caption: "Side-by-side brightness comparison across full-stop ISO sensitivity settings.",
    altText: "Visual comparison showing progressively brighter image exposure as ISO increases from ISO 100 toward high ISO.",
    canonicalFilename: "iso-sensitivity-comparison.jpeg",
    intrinsicWidth: 3000,
    intrinsicHeight: 2250,
    pendingNote: "Conditional ISO sensitivity comparison slot — add iso-sensitivity-comparison.jpeg to public/images/photography/ to populate.",
    phaseScope: "phase-4",
  },
  {
    id: "iso-noise-comparison",
    category: "iso",
    title: "High-ISO Sensor Noise & Grain Comparison",
    explanation:
      "Electronic amplification boosts faint ambient signal alongside inherent sensor noise floor, producing luminance grain and chroma color speckling at ISO 3200–6400+.",
    caption: "Close-up comparison showing clean tonal transitions at low ISO versus digital grain at high ISO.",
    altText: "Comparison illustrating clean noise-free detail at base ISO 100 alongside increasing luminance and chroma noise at high ISO values.",
    canonicalFilename: "iso-noise-comparison.jpeg",
    intrinsicWidth: 3000,
    intrinsicHeight: 2250,
    pendingNote: "Conditional ISO noise comparison slot — add iso-noise-comparison.jpeg to public/images/photography/ to populate.",
    phaseScope: "phase-4",
  },
  {
    id: "iso-field-tradeoff-action",
    category: "iso",
    title: "Using Higher ISO to Sustain Fast Action Shutter Speeds",
    explanation:
      "Raising ISO does not darken optical blur—instead it buys shutter speed stops. Wildlife photographers raise ISO in subdued light to keep birds sharp at 1/2000s+.",
    caption: "Real-world trade-off: dialing higher ISO enables crisp high-speed shutter freeze under moderate daylight.",
    altText: "Bird of prey gliding against a bright blue sky accompanied by guidance explaining raising ISO to photograph birds in flight.",
    canonicalFilename: "Aperture shutter (1)-46.jpg",
    fallbackSlideFilename: "Aperture shutter (1)-46.jpg",
    intrinsicWidth: 3000,
    intrinsicHeight: 2250,
    pendingNote: "High ISO action trade-off example.",
    phaseScope: "phase-4",
  },
  {
    id: "iso-field-tradeoff-landscape",
    category: "iso",
    title: "Using Higher ISO to Keep Handheld Narrow Apertures Sharp",
    explanation:
      "When shooting a deep landscape handheld at f/11–f/16 without a tripod, raising ISO lets shutter speed stay fast enough to avoid camera shake.",
    caption: "Landscape scenario demonstrating why narrow depth-of-field handheld shots sometimes justify higher ISO.",
    altText: "Rolling green hillside landscape with caption explaining using high ISO to hold a narrow aperture while handholding.",
    canonicalFilename: "Aperture shutter (1)-47.jpg",
    fallbackSlideFilename: "Aperture shutter (1)-47.jpg",
    intrinsicWidth: 3000,
    intrinsicHeight: 2250,
    pendingNote: "High ISO handheld landscape trade-off example.",
    phaseScope: "phase-4",
  },

  // === EXPOSURE & BRIGHTNESS EXAMPLES ===
  {
    id: "exposure-brightness-comparison",
    category: "exposure",
    title: "Underexposed (-2 EV) vs. Correct (0 EV) vs. Overexposed (+2 EV)",
    explanation:
      "Stops directly control brightness: -2 EV leaves shadow regions starved of light, 0 EV centers tones safely across the sensor's dynamic range, and +2 EV blows out bright skies into pure clipping white.",
    caption: "Five-step brightness scale (-2EV, -1EV, 0EV, +1EV, +2EV) illustrating shadow loss on the left and highlight blowout on the right.",
    altText: "Horizontal strip comparing a train photograph across -2EV (very dark underexposed), -1EV, 0EV (balanced correct exposure), +1EV, and +2EV (bright washed-out overexposure).",
    canonicalFilename: "exposure-brightness-comparison.jpeg",
    fallbackSlideFilename: "Aperture shutter (1)-66.jpg",
    intrinsicWidth: 3000,
    intrinsicHeight: 2250,
    pendingNote: "Awaiting exposure-brightness-comparison.jpeg in public/images/photography/.",
    phaseScope: "phase-4",
  },
  {
    id: "standard-exposure-stops-scale",
    category: "exposure",
    title: "Standard Full-Stop Exposure Scale",
    explanation:
      "Full-stop progressions across Aperture, Shutter Speed, and ISO align step-for-step so opening 1 stop on one dial offsets tightening 1 stop on another.",
    caption: "Aligned full-stop scales for Shutter Speed, Aperture f-numbers, and ISO values.",
    altText: "Chart showing aligned full-stop scales for aperture, shutter speed, and ISO sensitivity.",
    canonicalFilename: "standard-exposure-stops-scale.jpeg",
    intrinsicWidth: 3000,
    intrinsicHeight: 2250,
    pendingNote: "Conditional stops scale slot — add standard-exposure-stops-scale.jpeg to public/images/photography/ to populate.",
    phaseScope: "phase-4",
  },
  {
    id: "exposure-triangle-diagram",
    category: "exposure",
    title: "Exposure Triangle Reciprocity Diagram",
    explanation:
      "Aperture, Shutter Speed, and ISO share exposure equilibrium while each governs a distinct secondary creative effect: depth of field, motion blur, or digital noise.",
    caption: "Visual model connecting the three corners of manual exposure.",
    altText: "Diagram showing the Exposure Triangle uniting Aperture, Shutter Speed, and ISO.",
    canonicalFilename: "exposure-triangle-diagram.jpeg",
    intrinsicWidth: 3000,
    intrinsicHeight: 2250,
    pendingNote: "Conditional Exposure Triangle diagram slot — add exposure-triangle-diagram.jpeg to public/images/photography/ to populate.",
    phaseScope: "phase-4",
  },

  // === FUTURE PHASE 6 LIGHTING REGISTRY (Reused cleanly without rendering in Phase 4) ===
  {
    id: "three-point-lighting-setup-a",
    category: "lighting",
    title: "Three-Point Lighting Setup (Variant A)",
    explanation: "Classic key, fill, and rim/hair light arrangement used in studio portraits.",
    caption: "Overhead lighting diagram placing Key, Fill, and Back light around a subject.",
    altText: "Three-point studio lighting diagram showing Key, Fill, and Backlight angles.",
    canonicalFilename: "three-point-lighting-setup-a.png",
    intrinsicWidth: 1600,
    intrinsicHeight: 1200,
    pendingNote: "Reserved for Phase 6 Lighting Tutor — add three-point-lighting-setup-a.png to public/images/photography/.",
    phaseScope: "phase-6",
  },
  {
    id: "three-point-lighting-setup-b",
    category: "lighting",
    title: "Three-Point Lighting Setup (Variant B)",
    explanation: "Alternative three-point lighting ratio separating subject from backdrop.",
    caption: "Studio lighting geometry with adjusted key-to-fill ratios and rim accent.",
    altText: "Three-point studio lighting diagram variant showing key and separation light placement.",
    canonicalFilename: "three-point-lighting-setup-b.png",
    intrinsicWidth: 1600,
    intrinsicHeight: 1200,
    pendingNote: "Reserved for Phase 6 Lighting Tutor — add three-point-lighting-setup-b.png to public/images/photography/.",
    phaseScope: "phase-6",
  },
  {
    id: "portrait-lighting-example",
    category: "lighting",
    title: "Portrait Lighting Example",
    explanation: "Directional portrait lighting shaping facial contours and eye catchlights.",
    caption: "Portrait demonstrating modeled shadow transitions and controlled highlights.",
    altText: "Portrait photograph illustrating directional key lighting and soft falloff.",
    canonicalFilename: "portrait-lighting-example.jpeg",
    intrinsicWidth: 1600,
    intrinsicHeight: 1200,
    pendingNote: "Reserved for Phase 6 Lighting Tutor — add portrait-lighting-example.jpeg to public/images/photography/.",
    phaseScope: "phase-6",
  },
  {
    id: "low-key-cat-lighting-example",
    category: "lighting",
    title: "Low-Key Cat Lighting Example",
    explanation: "Low-key rim lighting emphasizes dark texture while keeping background shadows rich.",
    caption: "Low-key animal portrait sculpted with dramatic directional light.",
    altText: "Low-key photograph of a cat illuminated dramatically against a dark shadow backdrop.",
    canonicalFilename: "low-key-cat-lighting-example.jpeg",
    intrinsicWidth: 1600,
    intrinsicHeight: 1200,
    pendingNote: "Reserved for Phase 6 Lighting Tutor — add low-key-cat-lighting-example.jpeg to public/images/photography/.",
    phaseScope: "phase-6",
  },
] as const;

export type PhotographyAssetMap = Record<string, ResolvedVisualAsset>;
