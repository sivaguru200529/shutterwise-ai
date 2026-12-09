import type {
  FlashConceptLesson,
  GenreLightingGuide,
  KelvinPreset,
  PortraitLightingSetup,
  WhiteBalancePresetGuide,
} from "@/types/lighting";

export const PORTRAIT_BEGINNER_STEPS: readonly string[] = [
  "Step 1 — Control Ambient First: Shut off conflicting warm ceiling fixtures or step out of dappled noon sunlight so your main key light alone sets tone.",
  "Step 2 — Position Subject Far Enough Off the Background: Pull the model at least 4–6 feet away from rear walls so key light falloff keeps backgrounds clean and natural.",
  "Step 3 — Lock in Eyes & Key Angle: Place your key light (window or softbox) ~35°–45° to one side and raised 15°–30° above eye line so upper eyelids catch crisp life catchlights.",
  "Step 4 — Check Shadow Cheek & Adjust Fill: If shadows look overly dark or hollow, slide a plain white foam board or reflector closer on the opposite side until facial depth feels balanced.",
  "Step 5 — Add Separation (Optional Second Light): Aim a gentle rim/hair flash or bright sky edge softly behind shoulders to lift dark hair off charcoal backdrops.",
] as const;

export const PORTRAIT_ONE_LIGHT_SETUPS: readonly PortraitLightingSetup[] = [
  {
    id: "rembrandt-setup",
    group: "one-light",
    title: "Rembrandt Lighting (Single Key)",
    lightPlacement:
      "~45°–60° sideways from camera axis, raised sharply ~35°–45° downward toward the model's front eye.",
    cameraAndSubjectPlacement:
      "Subject angled gently slightly toward key side (~15° torso turn); camera framed straight onto eye line at 50mm–85mm.",
    expectedVisualResult:
      "One illuminated side facing the key, plus an unmistakable bright crisp light triangle underneath the eye on the opposite darker shadow cheek.",
    recommendedUseCase: "Timeless fine-art portraiture, moody actor character headshots, vintage painterly depth.",
    commonMistakes: [
      "Lowering light stand down to nose level (flattens triangle away horizontally).",
      "Letting shadow eye lose its sparkling catchlight entirely.",
    ],
    diagram: {
      lightAngleDeg: -50,
      elevationLabel: "Key 45° Raised High",
      softness: "moderate",
      showReflector: true,
    },
    imageSrc: "/images/photography/lighting/window-portrait-lighting.jpg",
    imageAlt: "Soft 45-degree off-axis key illuminating cheek with classic directional falloff.",
  },
  {
    id: "loop-setup",
    group: "one-light",
    title: "Loop Lighting (Single Key)",
    lightPlacement:
      "~30°–45° off camera axis, elevated just comfortably above eye line (~25°–35° downward).",
    cameraAndSubjectPlacement:
      "Camera straight front-on; model's chin turned subtly toward the shadow or key depending on broad/short face modeling.",
    expectedVisualResult:
      "A small pleasant oval nose-shadow loop dropping slightly beside the nostril WITHOUT touching the shadow along the outer cheekbone.",
    recommendedUseCase: "Most versatile flattering setup for corporate headshots, family portraits, and editorial lifestyle.",
    commonMistakes: [
      "Pushing key too far sideways past 60°, merging nose shadow completely into Rembrandt or Split contrast.",
    ],
    diagram: {
      lightAngleDeg: -36,
      elevationLabel: "Key 35° Slightly Above Eyes",
      softness: "soft",
    },
    imageSrc: "/images/photography/lighting/loop-lighting.jpg",
    imageAlt: "Studio Loop lighting showing soft gentle downward nose contour and balanced cheek falloff.",
  },
  {
    id: "butterfly-setup",
    group: "one-light",
    title: "Butterfly / Paramount Lighting (Single Key)",
    lightPlacement:
      "Centered inline directly above the camera lens tilted downward at ~35°–45°.",
    cameraAndSubjectPlacement:
      "Lens positioned just under key modifier's bottom lip; subject gazes squarely straight into the lens.",
    expectedVisualResult:
      "Symmetrical glowing cheekbones and forehead ridge paired with a small clean butterfly shadow nested right under the nostrils.",
    recommendedUseCase: "High-fashion beauty, jewelry, makeup glam, angular jawline sculpting.",
    commonMistakes: [
      "Raising light way too high (`>60°` overhead), dropping black nose shadow down onto lips or shrouding deep eyes.",
    ],
    diagram: {
      lightAngleDeg: 0,
      elevationLabel: "0° Centered Above Lens",
      softness: "soft",
      showReflector: true,
      reflectorAngleDeg: 10,
    },
    imageSrc: "/images/photography/lighting/butterfly-lighting.jpg",
    imageAlt: "Straight-on Butterfly studio beauty lighting with crisp symmetrical highlights and centered nose shadow.",
  },
  {
    id: "split-setup",
    group: "one-light",
    title: "Split Lighting (Single Key)",
    lightPlacement:
      "Strict 90° lateral placement aligned horizontally beside subject ear with zero spill bouncing off side walls.",
    cameraAndSubjectPlacement:
      "Subject faces dead straight ahead toward camera while key rakes straight across nose ridge.",
    expectedVisualResult:
      "Crisp 50/50 vertical split diving half the face in bright sculpting texture and half deep dramatic charcoal shadow.",
    recommendedUseCase: "Dramatic musician, athlete, or artistic black-and-white character imagery.",
    commonMistakes: [
      "Placing key light beside a bright white closet wall, allowing room bounce to accidentally illuminate the shadow half grey.",
    ],
    diagram: {
      lightAngleDeg: -90,
      elevationLabel: "90° Strict Lateral Split",
      softness: "hard",
    },
    imageSrc: "/images/photography/lighting/softbox-studio-setup.jpg",
    imageAlt: "Large octagonal studio softbox positioned tightly off-camera toward seated model before dark seamless.",
  },
  {
    id: "side-window-setup",
    group: "one-light",
    title: "Directional Side + Bounce Reflector",
    lightPlacement:
      "Large diffused window or softbox positioned near 75°–90° off axis; matte white/silver reflector tilted close opposite key.",
    cameraAndSubjectPlacement:
      "Subject positioned ~3 feet beside window glass so rapid indoor falloff turns room backdrop softly dark.",
    expectedVisualResult:
      "Strong three-dimensional wrap cleanly modulated with transparent shadow detail lifted nicely along the far jawline.",
    recommendedUseCase: "Zero-budget home natural-light portraits matching high-end studio wraps.",
    commonMistakes: [
      "Leaving yellow ceiling bulbs glowing overhead—polluting clean neutral daylight shadows.",
    ],
    diagram: {
      lightAngleDeg: 85,
      elevationLabel: "Side Window Key + Reflector",
      softness: "soft",
      showReflector: true,
      reflectorAngleDeg: -75,
    },
    imageSrc: "/images/photography/lighting/reflector-fill-setup.jpg",
    imageAlt: "Outdoor portrait bounce fill setup demonstrating opposite shadow lift with silver reflector.",
  },
] as const;

export const PORTRAIT_MULTI_LIGHT_ROLES: readonly PortraitLightingSetup[] = [
  {
    id: "multi-key-light",
    group: "multi-light-role",
    title: "1. Key Light (Primary Dominant Light)",
    lightPlacement: "Off-axis at 35°–60° raised gently above eyes, setting primary direction and shadow shapes.",
    cameraAndSubjectPlacement: "Always adjusted FIRST while every secondary light remains turned completely OFF.",
    expectedVisualResult: "Establishes core facial form, catchlights, exposure baseline, and dominant shadow orientation.",
    recommendedUseCase: "Foundation of every 2-, 3-, or 4-light production setup.",
    commonMistakes: ["Turning all studio lights on together immediately—making it impossible to tell which lamp caused ugly cross-shadows."],
    diagram: { lightAngleDeg: -45, elevationLabel: "Primary Key Alone", softness: "soft" },
  },
  {
    id: "multi-fill-light",
    group: "multi-light-role",
    title: "2. Fill Light (Shadow Ratio Control)",
    lightPlacement: "Opposite or close near lens axis, dialed 1 to 3 stops DIMMER than the Key light (or replaced by a reflector).",
    cameraAndSubjectPlacement: "On-axis fill prevents secondary competing shadow angles slicing across nostrils.",
    expectedVisualResult: "Lifts dense shadow density uniformly (`2:1` joyful corporate look vs `8:1` moody contrast).",
    recommendedUseCase: "Tailoring commercial mood ratios without adding double shadows under noses.",
    commonMistakes: ["Setting Fill power equal to Key power (`1:1`), erasing all shape and flattening cheekbones completely."],
    diagram: { lightAngleDeg: -45, elevationLabel: "Key + Soft Opposite Fill", softness: "soft", showReflector: true, reflectorAngleDeg: 35 },
  },
  {
    id: "multi-backlight",
    group: "multi-light-role",
    title: "3. Backlight / Rim Light (Edge Separation)",
    lightPlacement: "~135°–165° behind subject flagged cleanly away from lens glass via grid or barn doors.",
    cameraAndSubjectPlacement: "Verify dark clothing or brown hair does not blend into dark studio backdrop.",
    expectedVisualResult: "Luminous crisp edge tracing shoulders, sleeves, and jawline off shadow zones.",
    recommendedUseCase: "High-key commercial clean separation and dramatic dark-wall athletic photography.",
    commonMistakes: ["Leaving grid off bare rear flash—spraying blinding flare fog across the lens glass and draining contrast."],
    diagram: { lightAngleDeg: -45, elevationLabel: "Key + Rear Edge Separation", softness: "soft", secondaryRimAngleDeg: 145 },
  },
  {
    id: "multi-hair-light",
    group: "multi-light-role",
    title: "4. Hair Light (Overhead Boom Accent)",
    lightPlacement: "High behind subject angled downward tightly via gridded stripbox or snoot (`~170°` elevated boom).",
    cameraAndSubjectPlacement: "Skim just top of crown and curls WITHOUT splashing brightness forward onto nose tip!",
    expectedVisualResult: "Silky metallic highlights bringing texture and separation into dark brunettes and textured curls.",
    recommendedUseCase: "Classic three-point corporate portraits and salon lookbooks.",
    commonMistakes: ["Angling hair flash too far forward—highlighting forehead grease or ears brighter than face."],
    diagram: { lightAngleDeg: -42, elevationLabel: "Key + Boom Crown Accent", softness: "soft", secondaryRimAngleDeg: 172 },
  },
  {
    id: "multi-background-light",
    group: "multi-light-role",
    title: "5. Background Light (Backdrop Tone & Gradient)",
    lightPlacement: "Low stand hidden directly behind sitter's back pointing rearward onto seamless wall.",
    cameraAndSubjectPlacement: "Subject stands >= 5 ft ahead of backdrop so main Key stays strictly separated from wall exposure.",
    expectedVisualResult: "Creates gentle radial spotlight glow behind shoulders, turning dull neutral gray paper into deep gradient slate.",
    recommendedUseCase: "Corporate executive walls, glowing white commercial seamless, colorful colored-gel portraits.",
    commonMistakes: ["Standing model 1 foot from backdrop while cranking wall flash—backlighting bounces wildly around shoulders causing soft edge blur."],
    diagram: { lightAngleDeg: -45, elevationLabel: "Key + Rear Backdrop Pool", softness: "soft", secondaryRimAngleDeg: 180 },
  },
] as const;

export const GENRE_LIGHTING_GUIDES: readonly GenreLightingGuide[] = [
  {
    genreSlug: "portrait-photography",
    genreTitle: "Portrait Photography Lighting",
    phase5Href: "/learn/genres/portrait-photography",
    recommendedConditions: ["Golden Hour low sun", "Open shaded alley / tree canopy", "Large soft North Window or large softbox"],
    preferredDirection: "45° elevated off-axis key (Loop / Rembrandt) or soft backlight + front reflector bounce.",
    commonLightingChallenges: [
      "Squinting eyes and dark under-eye sockets in direct noon sunlight.",
      "Mixed color casts from yellow room ceiling bulbs + cool windows.",
    ],
    techniquesToOvercome: [
      "Turn subject's back to midday sun, stand in open shade, or place translucent scrim overhead.",
      "Turn off indoor artificial lights when using window daylight.",
    ],
    practicalExercise: "Shoot two identical framing portraits: one facing a bright window straight on (`front`) and one rotated 45° sideways with white foam fill (`loop`).",
    sampleImageSrc: "/images/photography/genres/portrait-photography.jpg",
    sampleImageAlt: "Golden hour rim-lit portrait separating curly hair clearly from twilight park backdrop.",
  },
  {
    genreSlug: "landscape-photography",
    genreTitle: "Landscape Photography Lighting",
    phase5Href: "/learn/genres/landscape-photography",
    recommendedConditions: ["Golden Hour sunrise/sunset raking side rays", "Blue Hour calm twilight", "Dramatic clearing storm sunbreaks"],
    preferredDirection: "Cross-lighting / low 60°–110° side rays sculpting mountain ridges, sand dunes, and foliage depth.",
    commonLightingChallenges: [
      "High midday overhead light flattening valleys and washing vibrant mountain colors gray.",
      "Extreme bright sunset skies blowing out white while foreground boulders fall pitch dark.",
    ],
    techniquesToOvercome: [
      "Arrive 45 minutes early to shoot both pre-dawn Blue Hour calm and first Golden Hour ridge rays.",
      "Expose carefully to preserve bright highlight texture in RAW (or bracket +/- 2 EV on tripod for HDR merge).",
    ],
    practicalExercise: "Photograph one local skyline or hillside vista 20 minutes BEFORE sunset (Golden Hour warm rays) and stay 25 minutes AFTER sunset (Blue Hour twilight).",
    sampleImageSrc: "/images/photography/genres/landscape-photography.jpg",
    sampleImageAlt: "Alpine dawn peaks illuminated by low golden side sun floating above blue twilight cloud valley.",
  },
  {
    genreSlug: "street-photography",
    genreTitle: "Street Photography Lighting",
    phase5Href: "/learn/genres/street-photography",
    recommendedConditions: ["Low late-afternoon sun shafts between tall buildings", "Neon Blue Hour rain reflections", "Hard sunlight graphic shadows"],
    preferredDirection: "Dramatic cross-street beams, hard geometric backlight silhouettes, or glowing warm shopfront pockets.",
    commonLightingChallenges: [
      "Uncontrolled extreme brightness swings when walking between bright street sun and deep shaded building awnings.",
      "Flickering city LED billboards causing dark vertical shutter banding at fast electronic shutter speeds.",
    ],
    techniquesToOvercome: [
      "Pick one bright sunlight puddle on pavement ('light hunting'), lock manual exposure for those highlights, and wait for interesting silhouettes to step cleanly into frame.",
      "Use mechanical shutter under flickering city LED store signs.",
    ],
    practicalExercise: "Stand near a bright sunlit shop corner casting crisp shadow divides across pavement; capture three frames waiting cleanly until pedestrians enter ONLY the bright light pocket.",
    sampleImageSrc: "/images/photography/genres/street-photography.jpg",
    sampleImageAlt: "Late afternoon hard low city light carving long clean diagonal commuter shadows across asphalt stripes.",
  },
  {
    genreSlug: "wildlife-photography",
    genreTitle: "Wildlife Photography Lighting",
    phase5Href: "/learn/genres/wildlife-photography",
    recommendedConditions: ["First 90 minutes of dawn golden light", "Thin overcast bright clouds keeping bright plumage clean"],
    preferredDirection: "Low golden front/side angle keeping catchlights bright inside wild dark animal eyes, or crisp edge rim light in early mist.",
    commonLightingChallenges: [
      "Dappled forest overhead branches splattering patchy bright speckles across motionless animals.",
      "Dark bird eyes sinking featureless unless ambient light faces slightly toward the pupil.",
    ],
    techniquesToOvercome: [
      "Circle subtly around your position smoothly (never scaring animal) until catchlights appear brightly in its eye.",
      "During dull gray cloud days, raise camera contrast slightly and emphasize dark wet textures and quiet water reflections.",
    ],
    practicalExercise: "Track an outdoor bird or pet patiently until a low natural light angle sparks one crisp clear sky catchlight in its eye without blowing white feathers.",
    sampleImageSrc: "/images/photography/genres/wildlife-photography.jpg",
    sampleImageAlt: "Wild red fox catching crisp warm early morning side light along snout and bright iris.",
  },
  {
    genreSlug: "macro-photography",
    genreTitle: "Macro Photography Lighting",
    phase5Href: "/learn/genres/macro-photography",
    recommendedConditions: ["Calm bright overcast sky", "DIY close diffused LED/speedlight diffuser hood just inches from subject"],
    preferredDirection: "Close large relative diffused key (`45°` overhead-side) avoiding specular metallic hotspot blasts on chitin/droplets.",
    commonLightingChallenges: [
      "Tiny working distance (`2–6 inches`) lets long macro lens barrels physically cast black lens shadows right onto tiny subjects!",
      "Narrow `f/11–f/16` diffraction-resisting apertures eat precious ambient light.",
    ],
    techniquesToOvercome: [
      "Mount an angled soft macro diffuser hood over a speedlight extending close over the front of the lens barrel.",
      "Keep small white bounce cards low around leaves to lift under-petal insect legs.",
    ],
    practicalExercise: "Diffuse a bright room lamp cleanly through white baking parchment/shower-curtain fabric just 6 inches beside a single cut flower or watch dial at close focusing range.",
    sampleImageSrc: "/images/photography/genres/macro-photography.jpg",
    sampleImageAlt: "Close-up diffused lighting evenly revealing intricate compound insect eye facets without specular glare blowout.",
  },
  {
    genreSlug: "architecture-photography",
    genreTitle: "Architecture Photography Lighting",
    phase5Href: "/learn/genres/architecture-photography",
    recommendedConditions: ["Blue Hour dusk (`interior windows lit + blue twilight sky balanced`)", "Crisp clean sunlit side raking across concrete reliefs"],
    preferredDirection: "Oblique raking daylight revealing carved brick/steel façade relief—plus Blue Hour equalized indoor/outdoor balance.",
    commonLightingChallenges: [
      "Shooting exteriors at pitch-black midnight leaves dull jet-black sky voids and nuclear overexposed lobby windows.",
      "Direct overhead sun erases repeating facade depth cues.",
    ],
    techniquesToOvercome: [
      "Schedule hero architectural shoots during Blue Hour (`15–35 min` after sunset) when glowing tungsten interiors equalize smoothly against cobalt blue dusk sky luminance!",
      "Use tripod base ISO (`100`) and expose for bright glass panels so exterior geometry holds sharp lines.",
    ],
    practicalExercise: "Photograph an illuminated storefront or modern glass building right as evening twilight turns the upper sky deep cobalt equal to interior light brightness.",
    sampleImageSrc: "/images/photography/genres/architecture-photography.jpg",
    sampleImageAlt: "Glass museum exterior photographed at Blue Hour balancing warm glowing interior illumination against deep twilight sky.",
  },
  {
    genreSlug: "sports-photography",
    genreTitle: "Sports Photography Lighting",
    phase5Href: "/learn/genres/sports-photography",
    recommendedConditions: ["Bright outdoor daylight", "Clear Golden Hour stadium side light", "High-power synchronized off-camera arena strobes (where permitted)"],
    preferredDirection: "Low oblique stadium light or side sun illuminating determined athlete expressions inside helmets and sweat spray.",
    commonLightingChallenges: [
      "Flickering budget stadium/gym LED/metal-halide overhead lights cycling green/magenta color shifts and brightness bands at `1/1000s+`!",
      "Harsh black hat-brim / helmet shadows burying athlete faces.",
    ],
    techniquesToOvercome: [
      "Enable camera Anti-Flicker Shooting (mechanical shutter) indoors to time clicks at bulb luminance peaks.",
      "Keep positioning side-lit cleanly where natural rim highlights sweat/dust without shining blinding direct glare toward players' eyes (never fire unauthorized flash into active competitors' faces!).",
    ],
    practicalExercise: "Capture outdoor running/jumping movement with fast shutter speed angled roughly 45°–90° to late-afternoon sun to freeze flying dust/rim sweat cleanly.",
    sampleImageSrc: "/images/photography/genres/sports-photography.jpg",
    sampleImageAlt: "Track sprinter captured crisply mid-stride with warm golden sunlight skimming shoulders and airborne grit.",
  },
  {
    genreSlug: "food-photography",
    genreTitle: "Food Photography Lighting",
    phase5Href: "/learn/genres/food-photography",
    recommendedConditions: ["Large diffused side-back north window", "Large softbox / diffused LED positioned `~10–12 o'clock` rear-side"],
    preferredDirection: "45° Side-Backlight (never straight front flat flash!) skimming across glazes, crisp crust ridges, and liquid droplets.",
    commonLightingChallenges: [
      "Front-on lighting makes sauces look flat, dull, and unappetizing with distracting dead-white flash spots.",
      "Leaving yellow overhead dining chandeliers on creates sickly orange/green sauce casts alongside window light.",
    ],
    techniquesToOvercome: [
      "Place the dish beside a window angled behind-sideways (`~110°`), keep front white napkin/paper board opposite to lift crust shadows gently.",
      "Switch off all ceiling room bulbs cleanly and use frosted sheer curtains when direct afternoon beams hit glass.",
    ],
    practicalExercise: "Stage one bowl/plate beside a bright window; photograph first with window BEHIND your camera (`flat`) vs window BEHIND-SIDEWAYS (`110°` appetizing texture sheen).",
    sampleImageSrc: "/images/photography/genres/food-photography.jpg",
    sampleImageAlt: "Plated salmon illuminated with soft side-back window daylight highlighting crisp glaze sheen and herb texture.",
  },
] as const;

export const KELVIN_PRESETS: readonly KelvinPreset[] = [
  {
    id: "candlelight",
    label: "Candlelight / Ember Glow",
    approxKelvin: 1800,
    wbModeRecommendation: "Daylight (if keeping cozy orange mood) or Tungsten/Custom (to neutralize)",
    lightDescription: "Very deep fiery amber-orange light rich in long red wavelengths.",
    cameraEffectNote: "At Auto/Daylight WB looks deeply orange-golden; setting camera Kelvin ultra-low (~2000K) strips warmth toward stark cold gray.",
  },
  {
    id: "tungsten",
    label: "Warm Tungsten Bulb",
    approxKelvin: 3200,
    wbModeRecommendation: "Tungsten (~3,200K)",
    lightDescription: "Traditional warm household incandescent bulbs and theater halogen spotlights.",
    cameraEffectNote: "Camera set to Daylight (`~5,500K`) renders scenes noticeably orange/yellow; matching Tungsten (`~3,200K`) adds cool blue neutralization to keep whites crisp.",
  },
  {
    id: "daylight",
    label: "Neutral Noon Daylight / Flash",
    approxKelvin: 5500,
    wbModeRecommendation: "Daylight (~5,200K–5,600K)",
    lightDescription: "Clean standard midday sun beams and electronic camera flash units.",
    cameraEffectNote: "Balanced neutral white baseline—accurate skin tones and pure neutral white surfaces without warm or blue shifts.",
  },
  {
    id: "overcast",
    label: "Overcast Cloudy Sky",
    approxKelvin: 6500,
    wbModeRecommendation: "Cloudy (~6,000K–6,500K)",
    lightDescription: "Soft slightly cool daylight filtered evenly through cloud decks.",
    cameraEffectNote: "In Daylight WB photos can look mildly cold/pale; dialing WB up to Cloudy (~6,500K) warms subtle skin cheer back cleanly.",
  },
  {
    id: "shade",
    label: "Deep Open Shade / Blue Sky",
    approxKelvin: 7500,
    wbModeRecommendation: "Shade (~7,000K–8,000K)",
    lightDescription: "Outdoor shadows illuminated strictly by cool overhead blue sky dome rays.",
    cameraEffectNote: "Looks distinctly chilly cyan-blue under Daylight WB unless camera dials WB toward ~7,500K adding amber warmth compensation.",
  },
] as const;

export const WHITE_BALANCE_MODES: readonly WhiteBalancePresetGuide[] = [
  {
    id: "wb-daylight",
    modeName: "Daylight (Sun Icon)",
    approxCalibrationKelvin: "Approx. 5,200K – 5,600K",
    intendedLightSource: "Clear sunny outdoor scenes & speedlights; also locks Golden Hour amber tones faithfully!",
    visualEffectIfNeutral: "Neutral whites in midday sun; keeps warm sunset orange and blue dusk blue rather than Auto erasing them.",
    effectIfUsedOnWrongScene: "Under indoor warm tungsten bulbs -> heavy yellow-orange cast; outdoors in deep shade -> chilly blue skin.",
  },
  {
    id: "wb-cloudy",
    modeName: "Cloudy (Cloud Icon)",
    approxCalibrationKelvin: "Approx. 6,000K – 6,500K",
    intendedLightSource: "Overcast sky days or soft sunset warm-up boost.",
    visualEffectIfNeutral: "Adds gentle warming amber shift neutralizing pale blue cloudy skylight.",
    effectIfUsedOnWrongScene: "Inside already-warm incandescent rooms -> overly red/orange muddy skin tones.",
  },
  {
    id: "wb-shade",
    modeName: "Shade (House Shadow Icon)",
    approxCalibrationKelvin: "Approx. 7,000K – 8,000K",
    intendedLightSource: "Open shadow outdoors facing pure blue sky (no direct sunlight beams).",
    visualEffectIfNeutral: "Adds strong warm golden compensation restoring vibrant peachy health to cool shaded portraits.",
    effectIfUsedOnWrongScene: "Under blazing direct noon sun -> excessively warm golden/sunburned tint.",
  },
  {
    id: "wb-tungsten",
    modeName: "Tungsten / Incandescent (Bulb Icon)",
    approxCalibrationKelvin: "Approx. 3,000K – 3,400K",
    intendedLightSource: "Warm indoor filament lamps and warm stage spots.",
    visualEffectIfNeutral: "Injects heavy blue compensation calming heavy orange bulb glow cleanly.",
    effectIfUsedOnWrongScene: "Outdoors at noon -> deep glacial cyan/blue sci-fi cast (`Blue Hour boost effect`!).",
  },
  {
    id: "wb-fluorescent",
    modeName: "Fluorescent (Tube Icon)",
    approxCalibrationKelvin: "Approx. 3,800K – 4,200K (+ Magenta tint)",
    intendedLightSource: "Office tubes and older store fluorescent fixtures emitting subtle green spikes.",
    visualEffectIfNeutral: "Balances moderate warm-cool spectrum while injecting slight magenta tint offsetting greenish tubes.",
    effectIfUsedOnWrongScene: "In normal natural daylight -> unnatural pinkish-magenta skin tint.",
  },
  {
    id: "wb-auto",
    modeName: "Auto White Balance (AWB)",
    approxCalibrationKelvin: "Dynamic (~3,000K – 7,000K+)",
    intendedLightSource: "Everyday walk-around rapid changing light.",
    visualEffectIfNeutral: "Inspects scene colors intelligently per shot—most reliable in pure daylight or clean single LEDs.",
    effectIfUsedOnWrongScene: "Can neutralize glowing golden sunsets gray, or drift wildly frame-to-frame in colored room lights or single dominant color clothing.",
  },
  {
    id: "wb-custom",
    modeName: "Custom WB / Grey Card & Kelvin",
    approxCalibrationKelvin: "Exact calibrated K (1,800K – 10,000K)",
    intendedLightSource: "Mixed color-critical commercial product shoots, skin tone portraits, multi-camera shoots.",
    visualEffectIfNeutral: "Photographing an 18% neutral grey card in the exact scene spot guarantees 100% consistent color reproduction across dozens of frames.",
    effectIfUsedOnWrongScene: "Leaving yesterday's studio custom preset locked during today's outdoor shoot shifts colors persistently until reset!",
  },
] as const;

export interface KelvinEvaluation {
  kelvin: number;
  lightCategory: "Very Warm Candle/Amber" | "Warm Tungsten" | "Neutral Daylight" | "Cool Overcast" | "Deep Cool Shade";
  /** Approximate visual color emitted by light source at this Kelvin temp (for Educational Preview) */
  sourceLightHex: string;
  /** Approximate camera preview color if shooting with fixed 5,500K Daylight WB against this light */
  daylightWbCastNote: string;
  /** Educational summary clarifying approximate real-world behavior */
  wbMatchingExplanation: string;
}

export function evaluateKelvinColorTemperature(kelvin: number): KelvinEvaluation {
  const k = Math.min(9000, Math.max(1800, Math.round(kelvin)));

  if (k <= 2400) {
    return {
      kelvin: k,
      lightCategory: "Very Warm Candle/Amber",
      sourceLightHex: "#ff9b3d",
      daylightWbCastNote:
        "Under fixed Neutral Daylight (~5,500K) WB, candlelight/embers appear deep fiery amber-orange.",
      wbMatchingExplanation:
        "These approximate values around ~1,800K–2,400K represent intense long-wavelength warmth (candles, bonfires). Matching camera Kelvin downward (~2,200K) neutralizes the flame white; keeping ~5,500K preserves cozy amber mood.",
    };
  }
  if (k <= 4000) {
    return {
      kelvin: k,
      lightCategory: "Warm Tungsten",
      sourceLightHex: "#ffc878",
      daylightWbCastNote:
        "Under fixed Daylight (~5,500K) WB, indoor ~3,200K lamps cast golden-yellow skin and room walls.",
      wbMatchingExplanation:
        "Approximate indoor incandescent/Golden Hour range (~2,800K–3,800K). Dialing camera White Balance toward ~3,200K adds counteracting blue so whites look neutral.",
    };
  }
  if (k <= 5900) {
    return {
      kelvin: k,
      lightCategory: "Neutral Daylight",
      sourceLightHex: "#f8fafc",
      daylightWbCastNote:
        "Matches standard Daylight/Flash (~5,200K–5,600K) accurately with balanced neutral whites.",
      wbMatchingExplanation:
        "Clean neutral midday daylight & flash spectrum (~5,000K–5,800K average). Little to no strong color compensation required when Daylight WB is selected.",
    };
  }
  if (k <= 6900) {
    return {
      kelvin: k,
      lightCategory: "Cool Overcast",
      sourceLightHex: "#dbeafe",
      daylightWbCastNote:
        "Under neutral Daylight WB (~5,500K), ~6,500K cloudy scenes look mildly cool/pale slate.",
      wbMatchingExplanation:
        "Approximate overcast daylight range (~6,000K–6,800K). Switching camera WB up to Cloudy (~6,500K) gently restores welcoming skin warmth.",
    };
  }
  return {
    kelvin: k,
    lightCategory: "Deep Cool Shade",
    sourceLightHex: "#93c5fd",
    daylightWbCastNote:
      "Under neutral Daylight (~5,500K) WB, deep open shade and twilight skies render distinctly cool cyan-blue.",
    wbMatchingExplanation:
      "Approximate open-shade & twilight range (~7,000K–9,000K). Raising camera WB toward Shade (~7,500K) injects strong golden warmth to rescue cool shaded faces (or keep low if capturing dramatic Blue Hour!).",
  };
}

export const FLASH_CONCEPT_LESSONS: readonly FlashConceptLesson[] = [
  {
    id: "ttl-flash",
    title: "TTL (Through-The-Lens) Automatic Flash",
    badge: "AUTO METERING",
    explanation:
      "TTL fires a lightning-fast invisible pre-flash millisecond before the shutter opens, reads light bouncing back through your actual taking lens, and auto-throttles flash power instantly.",
    howItWorks:
      "Adapts instantaneously as photographers walk closer or farther across crowded dark dancefloors and receptions.",
    practicalUseCases: ["Weddings and candid indoor parties", "Run-and-gun journalistic flash"],
    hardwareAndCompatibilityNote:
      "Camera brands use proprietary TTL pins/protocols (Canon E-TTL, Nikon i-TTL, Sony ADI)—check exact camera/trigger brand compatibility before purchasing.",
  },
  {
    id: "manual-flash",
    title: "Manual Flash Power (1/1 to 1/128)",
    badge: "EXACT CONTROL",
    explanation:
      "Disables camera guessing cleanly so YOU specify fixed output power fractions (`1/1` full blast, `1/2`, `1/4`, `1/8`, `1/16`, `1/32`...) guaranteeing 100% identical brightness shot after shot.",
    howItWorks:
      "Because studio sitters stay stationary, TTL gets fooled whenever black tuxedos vs white bridal dresses switch spots in the viewfinder; Manual output locks exposure consistency completely.",
    practicalUseCases: ["Studio multi-light portrait setups", "Product tabletop sequences", "Outdoor fixed flash distance"],
    hardwareAndCompatibilityNote:
      "Lowest power settings (`1/32`–`1/128`) deliver MUCH faster flash recycle speed AND shorter flash pulse duration to freeze fast droplets mid-air.",
  },
  {
    id: "fec",
    title: "Flash Exposure Compensation (FEC)",
    badge: "+ / - FLASH BIAS",
    explanation:
      "Works just like standard Exposure Compensation (`+/- EV`) EXCEPT strictly tuning flash power alone while leaving ambient background brightness untouched (when camera stays in Manual/Av/Tv)! ",
    howItWorks:
      "If TTL flash over-brightens pale skin against dark curtains, dial `-1.0 FEC` so background ambience stays rich while the strobe drops gently by 1 stop.",
    practicalUseCases: ["Subtle outdoor `-1.3 EV` fill flash softening face shadows effortlessly"],
    hardwareAndCompatibilityNote:
      "Menu vs physical dial availability depends on camera tier and hot-shoe flash model.",
  },
  {
    id: "bounce-vs-direct",
    title: "Direct On-Axis Flash vs. Ceiling/Wall Bounce Flash",
    badge: "SIZE & ANGLE",
    explanation:
      "Pointing small bare flash forward creates harsh flat forehead highlights and ugly dark shadows pasted directly behind subjects. Swiveling that EXACT same speedlight upward/sideways into a white neutral ceiling/wall expands light source area 100x instantly!",
    howItWorks:
      "Bouncing off matte white drywall ceiling (`45°` slightly behind-and-above subject) recreates soft huge diffused window-quality light with pleasing depth.",
    practicalUseCases: [
      "Indoor ceiling bounce (`white/neutral ceilings < 12 ft`): smooth family celebrations",
      "Direct flash ONLY outdoors (`fill`) or through dedicated off-camera softbox/umbrella",
    ],
    hardwareAndCompatibilityNote:
      "Fixed pop-up flashes built into bodies generally CANNOT swivel upward to bounce! Avoid bouncing off bright orange, green, or neon ceilings which paint horrific color casts over everyone.",
  },
  {
    id: "sync-speed-and-hss",
    title: "Flash Sync Speed & High-Speed Sync (HSS)",
    badge: "SHUTTER MECHANICS",
    explanation:
      "Mechanical focal-plane shutters uncover the entire sensor simultaneously only up to Max Flash Sync Speed (typically `1/160s`–`1/250s` on most bodies, varies by shutter design). Shooting faster than sync speed with normal flash produces a thick black curtain stripe blocking half your photo!",
    howItWorks:
      "When shooting bright daylight outdoors wide open (`f/1.8` wanting `1/2000s` shutter), **High-Speed Sync (HSS)** pulses the strobe thousands of rapid micro-times while the narrow shutter slit sweeps past—eliminating black curtain bars.",
    practicalUseCases: ["Shallow `f/2.0` outdoor fill flash at noon using compatible HSS trigger & strobe"],
    hardwareAndCompatibilityNote:
      "CRITICAL CAVEAT: Not all cameras, studio strobes, or cheap triggers support HSS (especially mechanical leaf-shutter vs rolling electronic shutters where flash may be disabled!). Also HSS sacrifices ~1–2+ stops of total strobe power distance.",
  },
  {
    id: "slow-sync-and-two-exposures",
    title: "Slow Sync Flash & Dual Exposure Balance (Ambient vs. Flash)",
    badge: "GOLDEN LAW",
    explanation:
      "Remember the fundamental dual-exposure law of flash photography: **Flash Brightness = Aperture + ISO + Flash Power + Distance** (almost zero effect from Shutter Speed within sync range!), whereas **Background Ambient Light = Shutter Speed + Aperture + ISO**.",
    howItWorks:
      "Slow Sync pairs a slow ambient shutter speed (e.g., `1/15s` at twilight) WITH an instantaneous crisp flash burst (`~1/2000s`). The sharp flash freezes the foreground person tack-sharp while the slow shutter lets glowing evening streetlights & ambient dusk color shine richly behind!",
    practicalUseCases: ["Blue Hour evening event portraits capturing rich warm city lights behind crisp foreground subjects"],
    hardwareAndCompatibilityNote:
      "Rear-curtain sync fires flash at the END of exposure so dynamic ambient motion trails cleanly BEHIND moving subjects rather than in front.",
  },
] as const;

export const FLASH_PRACTICAL_EXAMPLES = [
  {
    title: "Indoor Portrait (No Black Wall Shadows)",
    settings: "Manual camera: 1/160s, f/2.8, ISO 400 · Flash bounced 45° sideways into neutral ceiling/wall (TTL or Manual ~1/8)",
    whyItWorks:
      "Slowing shutter toward 1/160s at ISO 400 captures natural room brightness while bounced ceiling flash sculpts soft 3D facial depth smoothly.",
  },
  {
    title: "Outdoor Noon Fill Flash (No Harsh Eyes)",
    settings: "Subject back to sun · Camera 1/200s (max sync, stopped down to f/8 ISO 100) OR enable HSS `f/2.8 1/2000s` · Flash `-1.0 FEC`",
    whyItWorks:
      "Ambient sky exposure holds natural blue highlights while gentle fill flash lifts shadowy chin/eye sockets transparently without looking 'flashed'.",
  },
  {
    title: "Ceiling Bounce vs Bare Direct Comparison",
    settings: "Locked `f/4, 1/160s, ISO 400` inside bright neutral room — fire Shot A aimed straight forward (`0°`), Shot B tilted `45°` sideways at clean white ceiling",
    whyItWorks:
      "Proves dramatically how identical flash hardware produces completely different shadow wrap solely by increasing apparent bounce emitter area.",
  },
  {
    title: "Freezing Rapid Action Splashes with Manual Flash",
    settings: "Darkened room (fast sync speed `1/200s` shutting out ambient glow completely) + Manual flash set VERY LOW (`1/32` or `1/64` power up close)",
    whyItWorks:
      "At `1/32`–`1/64` power close up, speedlight duration shrinks down to ~`1/10,000s–1/20,000s`—freezing exploding water droplets cleaner than even a `1/4000s` mechanical shutter!",
  },
] as const;
