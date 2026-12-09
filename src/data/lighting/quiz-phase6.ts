import type { LightingQuizCategory, LightingQuizQuestion } from "@/types/lighting";

export const LIGHTING_QUIZ_QUESTIONS: readonly LightingQuizQuestion[] = [
  // 1. Lighting Fundamentals (2)
  {
    id: "p6-q1-falloff",
    category: "lighting-fundamentals",
    relatedRoute: "/learn/lighting/fundamentals",
    question:
      "Using a studio softbox positioned just 2 feet from a portrait subject instead of 10 feet back causes background wall brightness behind them to drop off far more rapidly. Which physical principle explains this?",
    options: [
      "High-Speed Sync shutter curtain overlap",
      "Inverse-Square Law light falloff across close distances",
      "White Balance Kelvin cooling shift",
      "Rayleigh atmospheric sunset scattering",
    ],
    correctIndex: 1,
    explanation:
      "Localized light intensity drops steeply over short distances near the emitter (`inverse-square falloff`). Pulling a key light close creates huge subject brightness separation over rear walls just a few feet further back.",
  },
  {
    id: "p6-q2-properties-mix",
    category: "lighting-fundamentals",
    relatedRoute: "/learn/lighting/fundamentals",
    question:
      "Which lighting mistake produces conflicting muddy orange-and-blue color casts across opposite cheeks inside a bedroom portrait?",
    options: [
      "Using Single-Point AF on the nearest eye",
      "Mixing cool window daylight (~6,000K) simultaneously with warm incandescent overhead ceiling bulbs (~2,700K)",
      "Opening lens aperture wider than f/4",
      "Stopping shutter speed at 1/250s flash sync speed",
    ],
    correctIndex: 1,
    explanation:
      "Camera White Balance can only neutralize one color temperature globally. Mixing cool outdoor daylight with warm yellow indoor bulbs leaves conflicting color tints on different sides of the face.",
  },

  // 2. Hard vs Soft Light (2)
  {
    id: "p6-q3-hard-vs-soft-law",
    category: "hard-vs-soft",
    relatedRoute: "/learn/lighting/fundamentals",
    question:
      "Why does an overcast cloudy sky produce soft flattering shadows while bright midday direct sun casts razor-sharp harsh shadows, even though the physical sun itself is huge?",
    imageSrc: "/images/photography/genres/street-photography.jpg",
    imageAlt: "Crisp razor-sharp midday/afternoon sunlight shadows across asphalt street.",
    imageCaption: "Observe the clean, razor-sharp shadow borders cast by direct unobstructed sun.",
    options: [
      "Clouds shift sunlight wavelength completely outside sensor dynamic range",
      "At 93 million miles away the clear sun acts as a tiny ~0.5° point source, whereas clouds diffuse sun across the vast sky canopy making the apparent light source huge relative to the subject",
      "Clouds halve shutter speed electronically inside mirrorless bodies",
      "Hard sunlight hits lenses only below f/11",
    ],
    correctIndex: 1,
    explanation:
      "Light softness obeys APPARENT ANGULAR SIZE relative to the subject. The far-away sun behaves like a pinpoint; cloud cover expands that emitter across the entire overhead hemisphere.",
  },
  {
    id: "p6-q4-distance-softness",
    category: "hard-vs-soft",
    relatedRoute: "/learn/lighting/simulator",
    question:
      "If you push a 36-inch softbox backward from 3 feet away out to 15 feet away across a hall without changing the fabric at all, what happens to shadow softness on your model's face?",
    options: [
      "Shadows stay identically creamy because the fabric diameter did not shrink",
      "Shadows become noticeably crisper and harder because pushing the softbox back shrinks its apparent angular size relative to the face",
      "Color temperature drops down to 1,800K candlelight",
      "Depth of field automatically becomes shallower",
    ],
    correctIndex: 1,
    explanation:
      "Moving ANY modifier farther away shrinks its apparent angular size from the subject's perspective, tightening shadow feathering toward crisper hard edges.",
  },

  // 3. Light Direction (2)
  {
    id: "p6-q5-backlighting",
    category: "light-direction",
    relatedRoute: "/learn/lighting/fundamentals",
    question:
      "Which lighting direction is demonstrated here, and how did the photographer keep the hillside person sharply silhouetted against the radiant sky?",
    imageSrc: "/images/photography/lighting/backlighting-silhouette.jpg",
    imageAlt: "Person in side profile rendered dark silhouetted against glowing golden sunset clouds.",
    imageCaption: "Examine light placement relative to subject profile and bright horizon sky.",
    options: [
      "Front direct flash exposed strictly for shadows (+3 EV)",
      "Backlighting (light placed behind subject facing lens) exposed carefully for bright sunset sky highlights",
      "High centered Butterfly lighting above camera axis",
      "Overhead ceiling tube fluorescence",
    ],
    correctIndex: 1,
    explanation:
      "Positioning intense sunset light behind the profile subject while metering exposure for the bright sky creates bold dark silhouette graphics trimmed with rim glow.",
  },
  {
    id: "p6-q6-split-vs-front",
    category: "light-direction",
    relatedRoute: "/learn/lighting/fundamentals",
    question:
      "You want to reveal dramatic rough stone texture, fur strands, or fabric folds cleanly across an inanimate product. Which light direction achieves maximum textural depth?",
    options: [
      "Strict 0° camera-mounted front flash centered inline with lens",
      "Lateral 90° side lighting skimming parallel across surface ridges",
      "Shadow-less overcast cloud canopy with flat on-axis fill",
      "High-power ring light encircling the front lens element",
    ],
    correctIndex: 1,
    explanation:
      "Raking 90° side light throws micro-shadows sideways off every crack and ridge, turning subtle flat surfaces immediately sculptural and tactile.",
  },

  // 4. Natural Lighting (2)
  {
    id: "p6-q7-blue-hour",
    category: "natural-lighting",
    relatedRoute: "/learn/lighting/natural-light",
    question:
      "Inspect this evening architectural twilight study. Why do photographers specifically schedule this brief window right after sunset rather than waiting until pitch-black 10 PM?",
    imageSrc: "/images/photography/genres/architecture-photography.jpg",
    imageAlt: "Museum glass facade illuminated inside at Blue Hour matching deep indigo twilight sky.",
    imageCaption: "Twilight architectural shot balancing warm indoor lamps against sky brightness.",
    options: [
      "Because camera tripods lock physically only below 5°C",
      "During Blue Hour (`~20–35 min` post-sunset), ambient cobalt sky brightness balances cleanly against warm glowing interior windows rather than dropping into stark contrast black voids",
      "Because Auto White Balance only reads colors outdoors during twilight",
      "Wide apertures above f/2.8 disable mechanical shutters at midnight",
    ],
    correctIndex: 1,
    explanation:
      "Blue Hour creates natural complementary cobalt-and-gold balance where interior windows shine brightly while sky gradients retain luminous cobalt blue color instead of dead black.",
  },
  {
    id: "p6-q8-window-light",
    category: "natural-lighting",
    relatedRoute: "/learn/lighting/natural-light",
    question:
      "You are shooting a seated portrait next to a sheer-curtained north window indoors. What single physical step softens harsh glare if afternoon sunbeams unexpectedly hit the glass directly?",
    imageSrc: "/images/photography/lighting/window-portrait-lighting.jpg",
    imageAlt: "Soft sheer curtain portrait window setup creating creamy cheek glow.",
    imageCaption: "Indirect or curtain-diffused window daylight wrapping gently across cheek.",
    options: [
      "Raise ISO rapidly from 100 to 6400",
      "Draw matte sheer white curtain panels tightly across glass (acting as a huge translucent diffuser) or wait for indirect shade",
      "Turn on yellow tungsten dining chandeliers behind the model",
      "Use narrow aperture f/22 outdoors",
    ],
    correctIndex: 1,
    explanation:
      "Thin white sheer curtains diffuse narrow scorching afternoon beams across the full window frame—restoring soft studio octabox illumination instantly.",
  },

  // 5. Artificial Lighting (2)
  {
    id: "p6-q9-led-vs-strobe",
    category: "artificial-lighting",
    relatedRoute: "/learn/lighting/artificial-light",
    question:
      "Why do outdoor editorial photographers often choose battery Studio Strobes or Speedlights instead of continuous LED panels when battling midday bright sunshine?",
    options: [
      "LED lights cannot function in temperatures above 20°C",
      "Strobes release far higher peak flash intensity (`~5x–15x+`) over a tiny millisecond pulse—allowing clean low-ISO daylight match without blinding constant LED squinting",
      "Continuous LED lights never permit changing shutter speeds",
      "Strobes automatically change lens focal length cleanly",
    ],
    correctIndex: 1,
    explanation:
      "Continuous LEDs spread total wattage smoothly across full seconds; compact xenon flash concentrates immense peak output inside split milliseconds to match sunny outdoors effortlessly.",
  },
  {
    id: "p6-q10-grid-control",
    category: "artificial-lighting",
    relatedRoute: "/learn/lighting/artificial-light",
    question:
      "You want dark moody charcoal portrait shadows in a small room with bright beige walls. Which accessory mounts over a softbox face or reflector to prevent wide light spill splashing onto the beige walls?",
    options: [
      "Translucent shoot-through umbrella",
      "Honeycomb Grid (Eggcrate)",
      "Large silver collapsible bounce dish",
      "Ring light diffuser mount",
    ],
    correctIndex: 1,
    explanation:
      "A honeycomb grid channels central light cleanly onto the subject while blocking wide off-axis rays from spraying across walls behind.",
  },

  // 6. Light Modifiers (2)
  {
    id: "p6-q11-reflector-setup",
    category: "light-modifiers",
    relatedRoute: "/learn/lighting/modifiers",
    question:
      "In this outdoor open-shade portrait workflow, what exact lighting job is the assistant performing with the collapsible reflector?",
    imageSrc: "/images/photography/lighting/reflector-fill-setup.jpg",
    imageAlt: "Assistant crouching in shade holding round silver-white reflector angled upward toward model chin.",
    imageCaption: "Study reflector placement below chest level angled toward model.",
    options: [
      "Blocking all ambient light completely like a negative fill flag",
      "Redirecting gentle sky light upward beneath chin and eyes (`passive fill`) to brighten dark brow/neck pockets and restore crisp iris catchlights",
      "Activating wireless High-Speed Sync across the tree canopy",
      "Changing sun temperature down to 1,800K flame glow",
    ],
    correctIndex: 1,
    explanation:
      "Under canopy overhang/shade, overhead sky rays fall slightly downward—bouncing gentle fill upward from waist level puts sparkle inside shaded eyes cleanly without powered strobes.",
  },
  {
    id: "p6-q12-modifier-caveat",
    category: "light-modifiers",
    relatedRoute: "/learn/lighting/modifiers",
    question:
      "Which accurate optical principle governs ALL photography light modifiers (`softboxes, umbrellas, reflectors, beauty dishes`)?",
    options: [
      "Every modifier produces identical fixed shadow softness regardless of distance, orientation, or room bounce",
      "Modifier performance ALWAYS depends on physical modifier diameter relative to subject distance, angle to lens axis, and light source characteristics",
      "Snoots widen light coverage wider than shoot-through umbrellas",
      "Attaching a smaller speedlight flash inside a softbox always darkens shadows completely black",
    ],
    correctIndex: 1,
    explanation:
      "A modifier never operates in isolation—softness and spill shift dramatically with subject-to-modifier distance, emitter beam spread, and angle.",
  },

  // 7. Portrait Lighting (2)
  {
    id: "p6-q13-butterfly-portrait",
    category: "portrait-lighting",
    relatedRoute: "/learn/lighting/portrait-setups",
    question:
      "Identify this symmetrical classic studio portrait setup characterized by glowing cheekbones and a tiny symmetrical wing shadow nestled cleanly directly underneath the nostrils:",
    imageSrc: "/images/photography/lighting/butterfly-lighting.jpg",
    imageAlt: "Beauty studio portrait with symmetrical highlights and small centered shadow beneath nose.",
    imageCaption: "Check both nose shadow geometry and left/right cheekbone balance.",
    options: [
      "Strict 90° Split Lighting",
      "Butterfly (Paramount) Lighting",
      "Eerie Underlighting below chin",
      "Rear Silhouette Rim Only",
    ],
    correctIndex: 1,
    explanation:
      "Centered overhead above the camera lens, Butterfly (Paramount) light sculpts symmetrical cheeks cleanly and leaves the unmistakable tiny butterfly wing shadow under the nostrils.",
  },
  {
    id: "p6-q14-rembrandt-signature",
    category: "portrait-lighting",
    relatedRoute: "/learn/lighting/portrait-setups",
    question:
      "What unmistakable visual signature separates classic Rembrandt lighting from slightly milder Loop portrait lighting?",
    options: [
      "Complete white-out bright exposure on both cheeks simultaneously",
      "The nose shadow merges downward with the outer cheek shadow to frame an isolated small bright triangle of light right under the shadow-side eye",
      "A circular doughnut reflection inside the irises from a ring light",
      "Total darkness across the entire silhouette edge",
    ],
    correctIndex: 1,
    explanation:
      "In Loop lighting, the small curved nose shadow stays detached cleanly from the cheek shadow; shifting key slightly higher/sideways connects them to enclose the signature Rembrandt eye triangle.",
  },

  // 8. Color Temperature & White Balance (2)
  {
    id: "p6-q15-kelvin-wb",
    category: "color-temperature",
    relatedRoute: "/learn/lighting/white-balance",
    question:
      "You photograph a golden sunset scene (~3,200K warm hues) indoors/outdoors and want your camera JPEG to KEEP the rich natural golden orange warmth rather than cooling it neutral. Which camera WB approach works most reliably?",
    options: [
      "Switch to Tungsten (~3,200K) which adds strong cooling blue neutralizing the orange sky gray",
      "Keep camera locked on Daylight (~5,500K) or slightly warmer Cloudy (~6,500K), avoiding Auto WB neutralizing orange sunsets",
      "Dial Kelvin down manually to 2,000K",
      "Use Fluorescent green-compensation mode",
    ],
    correctIndex: 1,
    explanation:
      "Matching Tungsten `3,200K` neutralizes warm 3,200K colors gray/neutral! Keeping WB at Neutral Daylight (`5,500K`) or Cloudy (`6,500K`) lets natural warm hues register faithfully orange-gold.",
  },
  {
    id: "p6-q16-shade-cast",
    category: "color-temperature",
    relatedRoute: "/learn/lighting/white-balance",
    question:
      "Portraits photographed outdoors under deep cool open shade lit strictly by blue sky (~7,500K) often turn faintly chilly bluish in Daylight WB (`~5,500K`). How does Shade WB fix skin tones?",
    options: [
      "Shade WB instructs the camera to blend warm amber warmth compensation matching ~7,500K ambient blue skylight",
      "Shade WB triggers pop-up flash at full `1/1` manual output automatically",
      "Shade WB shuts off Blue pixels inside the Bayer sensor array",
      "Shade WB converts exposure speed into bulb mode",
    ],
    correctIndex: 0,
    explanation:
      "Setting WB calibration up toward ~7,500K signals the processor that incident ambient light is chilly cool, adding balanced golden warmth to render white clothes neutral and skin healthy.",
  },

  // 9. Flash Photography (2)
  {
    id: "p6-q17-ambient-vs-flash",
    category: "flash-photography",
    relatedRoute: "/learn/lighting/flash",
    question:
      "When combining flash with ambient dusk twilight within your camera's normal Flash Sync Speed range (e.g., 1/30s vs 1/200s while keeping aperture & ISO locked), which exposure component changes noticeably when you slow down shutter speed?",
    options: [
      "Your subject's instantaneous flash brightness blows out 3 stops brighter",
      "The ambient dusk background grows brighter cleanly while the quick flash exposure on your main subject stays nearly unchanged",
      "Flash sync speed triples automatically to 1/4000s",
      "Both flash and ambient brighten identically step-for-step",
    ],
    correctIndex: 1,
    explanation:
      "Because an electronic strobe burst finishes inside roughly `1/1000s–1/10,000s` (far quicker than even `1/200s` shutter time), changing shutter speed inside normal sync limits controls ONLY ambient continuous light—never flash power!",
  },
  {
    id: "p6-q18-sync-band",
    category: "flash-photography",
    relatedRoute: "/learn/lighting/flash",
    question:
      "You exceed your mechanical shutter's Flash Sync Speed (`1/200s`) shooting standard flash without High-Speed Sync (HSS) enabled at `1/1000s`. What visible artifact usually scars your captured photo?",
    options: [
      "Circular purple flare spots around edges",
      "A solid dark black shutter-curtain bar slicing across part of the frame because the second curtain starts closing before the flash fires across the whole sensor",
      "Complete green monochrome tinting across skies",
      "Uncontrolled extreme ISO noise grain spikes",
    ],
    correctIndex: 1,
    explanation:
      "Above Flash Sync Speed, mechanical focal-plane shutters become narrow moving slits that never uncover the full sensor simultaneously—blocking instantaneous flash light off half the sensor unless HSS (where supported by hardware) pulses light continuously.",
  },
] as const;

export function getLightingQuizQuestions(
  category: LightingQuizCategory = "all"
): readonly LightingQuizQuestion[] {
  if (category === "all") return LIGHTING_QUIZ_QUESTIONS;
  return LIGHTING_QUIZ_QUESTIONS.filter((q) => q.category === category);
}

export interface LightingQuizAttempt {
  question: LightingQuizQuestion;
  selectedIndex: number;
  isCorrect: boolean;
}

export interface LightingCategoryScoreBreakdown {
  category: Exclude<LightingQuizCategory, "all">;
  label: string;
  correct: number;
  total: number;
  percentage: number;
}

export interface LightingQuizSummary {
  totalQuestions: number;
  correctCount: number;
  percentage: number;
  categoryBreakdown: LightingCategoryScoreBreakdown[];
  incorrectAttempts: LightingQuizAttempt[];
}

export const LIGHTING_CATEGORY_LABELS: Record<
  Exclude<LightingQuizCategory, "all">,
  string
> = {
  "lighting-fundamentals": "Lighting Fundamentals",
  "hard-vs-soft": "Hard vs. Soft Light",
  "light-direction": "Light Direction",
  "natural-lighting": "Natural Lighting",
  "artificial-lighting": "Artificial Lighting",
  "light-modifiers": "Light Modifiers",
  "portrait-lighting": "Portrait Lighting",
  "color-temperature": "Color Temperature",
  "flash-photography": "Flash Photography",
};

export function evaluateLightingQuizAttempt(
  question: LightingQuizQuestion,
  selectedIndex: number
): LightingQuizAttempt {
  return {
    question,
    selectedIndex,
    isCorrect: selectedIndex === question.correctIndex,
  };
}

export function calculateLightingQuizSummary(
  attempts: readonly LightingQuizAttempt[],
  totalQuestions: number
): LightingQuizSummary {
  const correctCount = attempts.filter((a) => a.isCorrect).length;
  const percentage = Math.round((correctCount / Math.max(1, totalQuestions)) * 100);
  const incorrectAttempts = attempts.filter((a) => !a.isCorrect);

  const categories = Object.keys(LIGHTING_CATEGORY_LABELS) as Exclude<
    LightingQuizCategory,
    "all"
  >[];

  const categoryBreakdown: LightingCategoryScoreBreakdown[] = [];
  for (const cat of categories) {
    const catAttempts = attempts.filter((a) => a.question.category === cat);
    if (catAttempts.length === 0) continue;
    const catCorrect = catAttempts.filter((a) => a.isCorrect).length;
    categoryBreakdown.push({
      category: cat,
      label: LIGHTING_CATEGORY_LABELS[cat],
      correct: catCorrect,
      total: catAttempts.length,
      percentage: Math.round((catCorrect / catAttempts.length) * 100),
    });
  }

  return {
    totalQuestions,
    correctCount,
    percentage,
    categoryBreakdown,
    incorrectAttempts,
  };
}
