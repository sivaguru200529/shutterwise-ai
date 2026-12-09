import type {
  ArtificialLightItem,
  LightModifierComparison,
  NaturalLightLesson,
} from "@/types/lighting";

export const NATURAL_LIGHT_LESSONS: readonly NaturalLightLesson[] = [
  {
    id: "golden-hour",
    title: "Golden Hour",
    approxKelvinRange: "Approx. 2,800K – 3,800K (Warm Amber-Gold)",
    characteristics: [
      "Occurs roughly 1 hour after sunrise and 1 hour before sunset when sun elevation stays low near the horizon.",
      "Atmospheric scattering filters short blue wavelengths away, wrapping scenes in rich golden-orange light.",
      "Low horizontal sun beams pass through haze softly—elongating shadows gently rather than chopping faces under eye sockets.",
    ],
    colorAndContrastBehavior:
      "Low directional contrast with glowing rim accents and velvety pastel highlights. Keep White Balance near Daylight (~5500K) rather than Auto if you want camera files to retain warm golden hues instead of neutralizing orange skies back to gray.",
    applications: [
      "Backlit outdoor portraits with warm hair rim glow and comfortable squint-free eye catchlights.",
      "Landscape vistas catching warm raking side light across canyon textures, pine trees, or alpine peaks.",
      "Wildlife and action sports painted in warm side sunlight against shadowed forest depth.",
    ],
    controlTechniques: [
      "Position models facing away from the low sun for rim halo and add a white/silver reflector gently in front.",
      "Inspect flare cleanly—angle lens hoods intentionally or keep stray sunlight rays out unless aiming for washed atmospheric glow.",
    ],
    imageSrc: "/images/photography/genres/portrait-photography.jpg",
    imageAlt: "Golden sunset outdoor portrait catching warm amber hair rim light and soft park backdrop bokeh.",
    imageCaption: "Golden Hour low sun carves glowing warm hair separation and soft wrap across skin tones.",
  },
  {
    id: "blue-hour",
    title: "Blue Hour",
    approxKelvinRange: "Approx. 6,800K – 9,000K (Deep Cobalt Twilight)",
    characteristics: [
      "Takes place during ~20–40 minute window just BEFORE sunrise or right AFTER sunset while solar rays scatter high blue atmospheric skylight.",
      "Zero harsh directional sun shadows—overall soft even cobalt sky illumination.",
      "Balanced sky luminance lets city streetlights, storefront neon, and architectural window lamps glow visibly without turning sky jet-black.",
    ],
    colorAndContrastBehavior:
      "Rich complementary orange/amber tungsten city lights against cool midnight-blue skies. Lower light volume demands slower shutter speeds (`1/4s` – `8s` on tripod) or wider apertures + clean higher ISO when handheld.",
    applications: [
      "Architectural exteriors glowing warmly from inside against cobalt dusk sky.",
      "Cityscape bridges, waterfront reflections, and blue-gold color harmony landscapes.",
      "Moody street photography blending warm streetlamp pockets with ambient cool twilight.",
    ],
    controlTechniques: [
      "Pack a sturdy tripod and shoot base ISO 100 at f/8–f/11 for silky city reflections and glowing windows without blowing highlights.",
      "Expose carefully slightly `-0.7 EV` if bright shop signs begin clipping pure white.",
    ],
    imageSrc: "/images/photography/genres/architecture-photography.jpg",
    imageAlt: "Modern glass museum during twilight Blue Hour showing glowing amber interior light against deep cobalt dusk sky.",
    imageCaption: "Blue Hour matches natural cool twilight tones seamlessly with warm glowing interior tungsten lighting.",
  },
  {
    id: "midday-light",
    title: "Midday Direct Sunlight",
    approxKelvinRange: "Approx. 5,200K – 5,800K (Crisp Neutral Daylight)",
    characteristics: [
      "Sun beams plunge steeply overhead from zenith with minimal atmospheric softening.",
      "Extremely harsh shadows with crisp razor-sharp contrast transitions.",
      "Wide extreme dynamic range—blinding highlights alongside pitch dark eye sockets and hat shadows.",
    ],
    colorAndContrastBehavior:
      "Challenging for casual smiling portraits because high vertical sun forces deep eye shadows and squinting—yet powerful when harnessed deliberately for geometric architecture, hard-shadow street journalism, or crisp shallow mountain colors.",
    applications: [
      "Graphic architectural shadow stripes and monochrome hard-contrast street scenes.",
      "Controlled portraits after stepping under open shade, awnings, or holding overhead translucent diffusion.",
    ],
    controlTechniques: [
      "Move subjects immediately into open tree shade or building alley shade where sky glow lights faces evenly.",
      "Or hold a collapsible 5-in-1 translucent diffuser panel between direct midday sun and the subject to recreate instant softbox quality.",
    ],
    imageSrc: "/images/photography/genres/street-photography.jpg",
    imageAlt: "Direct unobstructed sunlight casting sharp dark shadows cleanly across city asphalt and commuters.",
    imageCaption: "Hard unobstructed sun yields punchy graphic shadows across pavement—ideal for street geometry rather than un-modified overhead portraits.",
  },
  {
    id: "overcast-lighting",
    title: "Overcast / Cloudy Sky Lighting",
    approxKelvinRange: "Approx. 6,000K – 7,000K (Soft Cool-Neutral Diffused)",
    characteristics: [
      "Solid cloud clouds transform the entire sky canopy into an enormous overhead softbox.",
      "Ultra-gentle, almost shadow-less diffused wrapping around faces and small leaves.",
      "Colors appear richly saturated cleanly (wet foliage, flowers, feathers) without harsh clipped glare.",
    ],
    colorAndContrastBehavior:
      "Tends toward soft cool cyan-blue neutrality and modest flat contrast. Switching camera WB to Cloudy (`~6000K`) adds subtle welcoming skin warmth compared to Auto WB.",
    applications: [
      "Flattering group and solo portraits outdoors at ANY time of day without squinting.",
      "Macro flowers, botanical dew drops, mushrooms, and forest waterfalls avoiding ugly bleached white highlights.",
      "Outdoor location headshots where calm predictable light accelerates posing freedom.",
    ],
    controlTechniques: [
      "Include open sky directional bias (such as stepping just beneath a bright awning overhang facing outward) so soft overcast rays strike at a directional 45° angle instead of flat straight down.",
      "Hold a silver reflector slightly below face height to restore sparkling horizontal catchlights inside dull cloudy eyes.",
    ],
    imageSrc: "/images/photography/lighting/reflector-fill-setup.jpg",
    imageAlt: "Overcast shade outdoor portrait session utilizing natural overhead cloud canopy diffusion paired with upward silver fill reflector.",
    imageCaption: "Under overcast or tree-canopy shade, a silver reflector restores crisp eye catchlights and mild tonal pop cleanly.",
  },
  {
    id: "window-lighting",
    title: "Natural Window Lighting",
    approxKelvinRange: "Approx. 5,400K – 6,800K (North Daylight Indirect)",
    characteristics: [
      "Acts like a massive, variable studio softbox costing ₹0.",
      "Rapid dramatic light falloff moves exposure smoothly from bright cheek into moody interior shadow.",
      "Easy angle control simply by pivoting a chair relative to window glass (`front`, `45°`, `90°`, or `180°` silhouette).",
    ],
    colorAndContrastBehavior:
      "Clean natural daylight (north-facing windows avoid harsh direct sun beams). Critical rule: ALWAYS switch off warm overhead kitchen/ceiling yellow bulbs (`~2,700K–3,000K`) before photographing—mixing cool window sky light with orange indoor bulbs causes mismatched multi-tint skin casts.",
    applications: [
      "Classic indoor portraits (`45°` key angle, matte curtains for extra softness).",
      "Editorial plated food & craft product shoots (`45°–120°` side/back window highlight sheen + white foam paper shadow fill).",
      "Intimate silhouetted backlit bridal or newborn window studies.",
    ],
    controlTechniques: [
      "Front window: stand near window edge camera-to-glass pointing indoors for smooth bright beauty look; Side window: turn model slightly toward bright glass at 45°; Sheer white curtains diffuse harsh afternoon beam beams instantly.",
      "Hold plain white poster board on the darker room side just out of frame to fill shadows gently by 1–2 stops.",
    ],
    imageSrc: "/images/photography/lighting/window-portrait-lighting.jpg",
    imageAlt: "Portrait subject seated beside a sheer-curtained side window capturing soft graduated facial shadow falloff.",
    imageCaption: "A sheer-curtained window at 45° yields effortless creamy studio softbox falloff across skin and fabrics.",
  },
] as const;

export const NATURAL_LIGHT_EXERCISE = {
  title: "4-Scene Natural Light Comparison Lab",
  objective:
    "Discover firsthand how identical exposure hardware captures dramatically different skin tones, shadow edges, and mood purely by shifting natural light placement.",
  steps: [
    "Scene 1 — Direct Sunlight: Photograph a small textured object or willing friend facing unobstructed direct daylight. Observe harsh sharp shadow cuts and squinting.",
    "Scene 2 — Open Shade: Move the exact same subject steps sideways under a building overhang or shaded tree canopy facing toward open bright sky. Observe smooth, calm shadows.",
    "Scene 3 — Side Window Light: Step indoors beside a bright north/curtained window at 45°, turn off overhead tungsten bulbs, and shoot from ~3 feet back.",
    "Scene 4 — Inspect Side by Side: Open all three files together (`1`, `2`, `3`) comparing shadow edge hardness, white balance warmth, catchlight size inside eyes, and background depth.",
  ],
  comparisonCards: [
    {
      label: "1. Direct Sun",
      src: "/images/photography/genres/street-photography.jpg",
      alt: "Hard direct sun casting sharp street shadow edges.",
      takeaway: "High micro-contrast, crisp razor-sharp cast shadow edges, strong warmth.",
    },
    {
      label: "2. Open Shade + Reflector",
      src: "/images/photography/lighting/reflector-fill-setup.jpg",
      alt: "Open shade portrait lifted gently by silver bounce reflector.",
      takeaway: "Soft even facial wrapping; bounce reflector restores vivid eye catchlights cleanly.",
    },
    {
      label: "3. Soft Window Light",
      src: "/images/photography/lighting/window-portrait-lighting.jpg",
      alt: "Diffused window daylight casting gradual falloff indoors.",
      takeaway: "Directional 3D sculpting paired with buttery shadow feathering & clean depth falloff.",
    },
  ],
} as const;

export const ARTIFICIAL_LIGHT_ITEMS: readonly ArtificialLightItem[] = [
  {
    id: "speedlights",
    name: "Speedlights (Hot-Shoe Flash Units)",
    category: "light-source",
    whatItIs: "Compact, battery-powered xenon flash strobes that slide onto a camera hot shoe or operate off-camera via radio triggers.",
    howItWorks:
      "Fires an intense ultra-brief burst of light (~1/1000s–1/20,000s flash duration) synced accurately with camera shutter opening.",
    whenToUse: "Weddings, fast events, lightweight travel portraits, indoor ceiling bounce fill, or freezing quick splashes.",
    advantages: ["Fits easily in any bag", "Cordless AA/Li-ion battery freedom", "Usually supports TTL + HSS"],
    limitations: ["Small bare lens emits harsh light without bounce/modifier", "Slower recycle times + weaker power outdoors against midday sun"],
    suitableScenarios: ["Ceiling-bounced family portraits", "Off-camera umbrella rim light", "Outdoor fill flash at close range"],
  },
  {
    id: "studio-strobes",
    name: "Studio Strobes (Monolights / Battery Strobes)",
    category: "light-source",
    whatItIs: "High-output studio flash heads (150Ws to 1200Ws+) with built-in modeling lamps and standard Bowens modifier mounts.",
    howItWorks:
      "Delivers massive instantaneous flash energy (5x–15x brighter than speedlights), recycling quickly inside heavy studio modifiers.",
    whenToUse: "Portrait studios, commercial products, overpowering bright sunny afternoon backgrounds (`f/8` outside).",
    advantages: ["High output enables low ISO (`100`) & sharper `f/8` apertures", "Continuous modeling bulb lets you preview shadows before clicking shutter"],
    limitations: ["Heavier light stands required", "Budget AC strobes require power cords; needs compatible trigger synced cleanly"],
    suitableScenarios: ["Headshot & fashion studios", "Sun-overpowering outdoor editorial sports portraits"],
  },
  {
    id: "continuous-led",
    name: "Continuous LED Panels & COB Lights",
    category: "light-source",
    whatItIs: "Constant daylight/bi-color/RGB LED lights shining continuously rather than flashing instantaneously.",
    howItWorks:
      "Maintains steady live brightness (`What-You-See-Is-What-You-Get`) allowing simultaneous photo and video production with dimmer/Kelvin dials.",
    whenToUse: "Food table-top shoots, beginner indoor portraits, hybrid photo/video content creation, macro setups.",
    advantages: ["Exact live shadow & highlight preview inside EVF", "Works natively at ANY shutter speed without flash sync worries", "Bi-color units match ambient 3200K–5600K seamlessly"],
    limitations: ["Far weaker output per dollar than flash strobes against bright midday daylight", "Subjects may squint if run at 100% power close up"],
    suitableScenarios: ["Plated food close-ups", "Indoor low-light product flat-lays", "Quiet continuous toddler/pet shoots"],
  },
  {
    id: "ring-lights",
    name: "Ring Lights",
    category: "light-source",
    whatItIs: "Circular LED or flash halo mounted coaxially straight around the camera lens axis.",
    howItWorks:
      "Emits even shadow-free light from every direction centered smoothly around your optical shooting axis.",
    whenToUse: "Close-up beauty tutorials, macro insects/rings, webcam/creator headshots, eye-catching halo catchlights.",
    advantages: ["Instantly smooths fine texture shadows cleanly", "Distinctive glowing circular iris catchlights"],
    limitations: ["Flattens deep facial contour relief", "Often causes unmistakable circular doughnut glare inside eyeglasses"],
    suitableScenarios: ["Macro jewelry details", "Makeup beauty close-ups", "Zero-fuss solo self-portraits"],
  },
  {
    id: "softboxes",
    name: "Softboxes (Square / Octabox / Stripbox)",
    category: "shaper-modifier",
    whatItIs: "Enclosed fabric light tents featuring reflective silver interiors + translucent front diffusion fabric mounted over a strobe or LED.",
    howItWorks:
      "Internal silver lining spreads small bright flash across the wide front diffusion layer—expanding apparent emitter size while enclosing side spill cleanly.",
    whenToUse: "Flattering portraits, clean controlled products, indoor rooms with narrow distracting walls where light spill control matters.",
    advantages: ["Very even edge-to-edge diffused light", "Minimal backward stray light spill onto room walls", "Natural rectangular/circular eye catchlights"],
    limitations: ["Bulkier setup assembly compared to collapsible umbrellas"],
    suitableScenarios: ["Classic Rembrandt / Loop studio portraits", "Edge highlights on glossy bottles (Stripbox)"],
  },
  {
    id: "umbrellas",
    name: "Photography Umbrellas (Shoot-Through & Reflective)",
    category: "shaper-modifier",
    whatItIs: "Collapsible lightweight nylon umbrellas (white shoot-through or silver/white bounce) sliding effortlessly into any flash bracket.",
    howItWorks:
      "Shoot-through diffuses light forward softly; reflective bounces light back off wide concave fabric cleanly.",
    whenToUse: "Rapid location shoots, group portraits needing broad spill across multiple subjects on a tight budget.",
    advantages: ["Inexpensive, feather-light, unfolds in 5 seconds", "Wide broad coverage fills big studio spaces easily"],
    limitations: ["Spills stray bounce light onto every room wall/ceiling (harder to isolate dark moody backgrounds)"],
    suitableScenarios: ["First portable speedlight kit", "Broad cheerful multi-person indoor shoots"],
  },
  {
    id: "reflectors",
    name: "Collapsible Reflectors (5-in-1 / Foam Boards)",
    category: "shaper-modifier",
    whatItIs: "Passive non-powered matte white, silver, gold, or black fabric surfaces redirecting existing sun or key light.",
    howItWorks:
      "Bounces wasted peripheral rays right back into shaded chin, neck, or opposite-cheek zones without extra batteries.",
    whenToUse: "Outdoors beneath open shade, beside sunny windows, food tabletops needing shadow lift.",
    advantages: ["Zero batteries/triggers, low cost, instant live visual feedback as you tilt angle"],
    limitations: ["Wind catches collapsible disks outdoors like sails", "Gold/silver disks can cause strong squinting in direct sun"],
    suitableScenarios: ["Open-shade portrait chin fill", "Side-window food tabletop shadow lift"],
  },
  {
    id: "diffusers",
    name: "Scrims & Translucent Diffusers",
    category: "shaper-modifier",
    whatItIs: "Semi-transparent frosted white fabric panels placed cleanly BETWEEN a harsh bare light source and your subject.",
    howItWorks:
      "Scatters narrow parallel harsh sun rays in multiple wider angles across the scrim area—turning blinding point sunlight softly milky.",
    whenToUse: "Unavoidable noon sun outdoors, softening hard desk lamps for tabletop macro.",
    advantages: ["Turns blazing harsh midday sunlight instantly into large clean window light"],
    limitations: ["Drops brightness passing through by ~1 to 2 stops", "Requires stand or helper overhead outside"],
    suitableScenarios: ["Noon park editorial portrait", "Translucent garden flower macro photography"],
  },
  {
    id: "grids",
    name: "Honeycomb Grids (Eggcrates)",
    category: "shaper-modifier",
    whatItIs: "Crisscrossed black fabric or metal honeycomb louvers fitting flush across a softbox face or metal reflector dish.",
    howItWorks:
      "Physically blocks wide sideways stray light rays while letting forward central rays pass straight onto target subject only.",
    whenToUse: "Keep studio background walls dramatically dark charcoal even in tiny tight bedrooms.",
    advantages: ["Surgical control separating subject highlight brightly from shadowed background walls", "Preserves softness of main softbox center"],
    limitations: ["Costs ~0.5 to 1.5 stops of brightness depending on degree tightness (`20°` vs `40°`)"],
    suitableScenarios: ["Low-key moody portrait in small bright room", "Tight hair/rim light without lens flare"],
  },
  {
    id: "snoots",
    name: "Snoots",
    category: "shaper-modifier",
    whatItIs: "Narrow conical tube slipped snug onto a flash/LED head compressing light into a focused circular spotlight dot.",
    howItWorks:
      "Funnel walls trap peripheral expansion so output tightens into an intense hard circle edge.",
    whenToUse: "Spotlighting a wine label, dark hair highlight dot, or pinpointing theater/background wall drama.",
    advantages: ["Precision micro-spot highlight isolation", "Compact and cheap"],
    limitations: ["Very hard, small beam contrast—unflattering if aimed bare directly onto faces"],
    suitableScenarios: ["Spot hair accent light", "Dramatic still-life wine glass highlight"],
  },
  {
    id: "barn-doors",
    name: "Barn Doors (Four-Leaf Flags)",
    category: "shaper-modifier",
    whatItIs: "Hinged matte black metal flaps clipped tightly around standard round reflectors or studio Fresnel LEDs.",
    howItWorks:
      "Adjustable individual flaps slice light beams into rectangles/slits, blocking illumination cleanly off walls, lenses, or floors.",
    whenToUse: "Sculpting dramatic horizontal cinema slits across background backdrops or halting stray lens flare.",
    advantages: ["Infinitely adjustable rectangular slit beam trimming", "Holds heat safely on hot studio lamps"],
    limitations: ["Produces relatively hard beam shadow edges unless paired with diffusion gel"],
    suitableScenarios: ["Cinema slit shadows across background walls", "Cutting spill off white floor in product rooms"],
  },
] as const;

export const LIGHT_MODIFIER_COMPARISONS: readonly LightModifierComparison[] = [
  {
    id: "softbox",
    name: "Softbox",
    mainPurpose: "Produces controlled, soft directional light with clean enclosed spill.",
    howItChangesLight:
      "Spreads point flash smoothly across an interior baffle + front frosted sheet while dark side walls stop sideways splash onto room walls.",
    recommendedUsage:
      "Position within 1x–2x its front width from your subject (closer = softer wrap + faster background falloff). Notice pushing a small 24\" softbox across the room turns light crisper.",
    exampleScenarios: ["Studio headshots & Rembrandt lighting", "45° tabletop editorial food"],
    relativeSizeAndPositionCaveat:
      "Softness ALWAYS scales with modifier diameter relative to distance: a 48\" octabox at 3 feet gives lush creamy shadows, while an un-diffused 12\" mini softbox 10 feet away reads nearly hard.",
    beamSpreadDeg: 75,
    softnessRating: 92,
    directionalityControl: "Controlled Broad",
  },
  {
    id: "umbrella",
    name: "Photography Umbrella",
    mainPurpose: "Spreads and softens broad illumination effortlessly over wide spaces.",
    howItChangesLight:
      "Translucent shoot-through scatters light broadly in almost ~140° room arc; silver-lined bounce umbrellas keep slightly crisper snappy highlights.",
    recommendedUsage:
      "Fast portable events, beginner off-camera speedlight kits, or illuminating 4–6 group subjects together.",
    exampleScenarios: ["Family portraits indoors", "Rapid hotel/office corporate event booth"],
    relativeSizeAndPositionCaveat:
      "Because umbrellas throw wide bounce spill onto ceiling and room walls, light softness & contrast shift heavily based on wall color and proximity.",
    beamSpreadDeg: 135,
    softnessRating: 82,
    directionalityControl: "Wide Spill",
  },
  {
    id: "reflector",
    name: "5-in-1 Reflector",
    mainPurpose: "Redirects existing sunlight or studio key light into shaded pockets.",
    howItChangesLight:
      "Acts as an adjustable passive fill mirror: Matte White gives silky delicate fill; Silver increases crispness and catchlights; Gold warms cool open shade; Black blocks stray light ('negative fill').",
    recommendedUsage:
      "Place opposite your primary key/window/sun source angled subtly upward or laterally without blocking your camera.",
    exampleScenarios: ["Open-shade portrait chin fill", "Backlit golden-hour balance", "Side-window tabletop shadow rescue"],
    relativeSizeAndPositionCaveat:
      "Fill strength depends strictly on source intensity hitting the panel and distance/tilt angle toward your subject—never fixed regardless of ambient room brightness.",
    beamSpreadDeg: 90,
    softnessRating: 78,
    directionalityControl: "Controlled Broad",
  },
  {
    id: "diffuser",
    name: "Translucent Diffuser Panel",
    mainPurpose: "Scatters harsh point rays into softer gentle intensity.",
    howItChangesLight:
      "Intercepts tight directional sunlight or bare strobes, dispersing beams across the whole fabric frame while cutting total transmission ~1–2 stops.",
    recommendedUsage:
      "Hold overhead outdoors blocking noon sun or stretch beside harsh bare desk lamps for clean studio food light.",
    exampleScenarios: ["Harsh midday outdoor portraits", "Botanical backyard flower macro under sun"],
    relativeSizeAndPositionCaveat:
      "Holding a 40\" scrim just inches from your subject maximizes softness; placing that exact same scrim closer to the sun/strobe barely expands apparent size.",
    beamSpreadDeg: 110,
    softnessRating: 88,
    directionalityControl: "Wide Spill",
  },
  {
    id: "grid",
    name: "Honeycomb Grid / Eggcrate",
    mainPurpose: "Tightens beam angle and keeps stray light off unwanted backgrounds.",
    howItChangesLight:
      "Blocks sideways light rays using black honeycomb cells while keeping axial center direction intact—preserving central softbox quality while carving rapid vignette edges.",
    recommendedUsage:
      "Snap grids onto softboxes (`30°–45°`) or bare metal reflectors (`10°–20°`) when shooting dark low-key setups in bright small rooms.",
    exampleScenarios: ["Dramatic dark backdrop portraits in small apartments", "Focused rim light without lens flare"],
    relativeSizeAndPositionCaveat:
      "Grids cut light spill AND central brightness slightly (~1 stop); tightening angle from 40° to 10° narrows pool width significantly depending on distance to subject.",
    beamSpreadDeg: 35,
    softnessRating: 58,
    directionalityControl: "Focused Beam",
  },
  {
    id: "snoot",
    name: "Snoot",
    mainPurpose: "Funnel-restricts light into a crisp intense circular spotlight.",
    howItChangesLight:
      "Funnel walls eliminate wide expansion cleanly, throwing a concentrated narrow beam casting stark defined spotlight edges.",
    recommendedUsage:
      "Precision hair highlights, accenting background texture circles, or illuminating single glass bottles inside dark product sets.",
    exampleScenarios: ["Selective bottle spotlight", "Focused crown/hair rim dot"],
    relativeSizeAndPositionCaveat:
      "Spot diameter grows wider as you pull the snoot farther back, yet light quality stays hard because physical front opening stays small.",
    beamSpreadDeg: 18,
    softnessRating: 18,
    directionalityControl: "Spot Accent",
  },
  {
    id: "beauty-dish",
    name: "Beauty Dish",
    mainPurpose: "Produces signature punchy-yet-flattering fashion/beauty contrast.",
    howItChangesLight:
      "A central metal deflector blocks direct bulb glare while bouncing crisp light smoothly off an open dish bowl—mixing luminous center wrap with tighter sculpted cheek shadow roll-off.",
    recommendedUsage:
      "Place close (~3–4 feet) high-front-center above camera lens (`Butterfly`) for crisp cheekbones and round eye catchlights.",
    exampleScenarios: ["Cosmetic & editorial fashion beauty", "High-impact fitness/athlete headshots"],
    relativeSizeAndPositionCaveat:
      "Beauty dishes work distinctly ONLY up close (2–4 ft); step 10+ feet away and the sculpted dish roll-off disappears into standard hard dish light.",
    beamSpreadDeg: 60,
    softnessRating: 66,
    directionalityControl: "Controlled Broad",
  },
] as const;
