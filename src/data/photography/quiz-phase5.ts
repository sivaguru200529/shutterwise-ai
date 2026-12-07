import type { QuizQuestion } from "@/types/photography";

export type QuizTrackId = "all" | "genre" | "composition" | "focus";

export const PHASE5_QUIZ_QUESTIONS: readonly QuizQuestion[] = [
  // === GENRE IDENTIFICATION & PRACTICE (5) ===
  {
    id: "q5-genre-sports-shutter",
    category: "genre",
    relatedSlug: "/learn/genres/sports-photography",
    question:
      "You are photographing this outdoor track sprint in bright late-afternoon sunlight and want both feet, knees, and kicked track dirt frozen tack-sharp. Which shutter strategy should take top priority?",
    imageSrc: "/images/photography/genres/sports-photography.jpg",
    imageAlt: "Sprinter captured mid-stride airborne over a red track oval.",
    imageCaption: "Outdoor sprinting scene requiring crisp motion arrest.",
    options: [
      "Dial shutter speed down to 1/60s with a wide-angle lens so motion feels blurred",
      "Set Shutter Priority or Manual to 1/1600s–1/2500s paired with AF-C Continuous Autofocus",
      "Use f/22 and ISO 50 so the bright stadium highlights lock depth everywhere",
      "Switch to Single Autofocus (AF-S) and lock pre-focus on the empty lane ahead",
    ],
    correctIndex: 1,
    explanation:
      "Fast field athletics move several feet per fraction of a second; speeds around 1/1600s–1/2500s freeze airborne limbs cleanly while AF-C recalculates focus continuously across burst shots.",
  },
  {
    id: "q5-genre-landscape-settings",
    category: "genre",
    relatedSlug: "/learn/genres/landscape-photography",
    question:
      "Which combination best represents a classic tripod-mounted dawn alpine landscape aiming for crisp focus from the foreground ridge stones all the way to the sunlit peaks above the clouds?",
    imageSrc: "/images/photography/genres/landscape-photography.jpg",
    imageAlt: "Alpine peaks above valley clouds at dawn with foreground dark rocks.",
    imageCaption: "Dawn mountain vista across near foreground stone and distant horizon.",
    options: [
      "Base ISO (ISO 100), aperture around f/8–f/11, tripod stability, and shutter speed metered to expose properly without blowing sky highlights",
      "Mandatory f/1.8 at ISO 3200 handheld to soak up dim blue sky tones quickly",
      "Hard fixed preset of f/22 and 1/500s regardless of cloud brightness",
      "Continuous Burst at 1/4000s while zooming back and forth",
    ],
    correctIndex: 0,
    explanation:
      "On a tripod before sunrise, base ISO preserves full tonal dynamic range for clouds and shadows, while f/8–f/11 hits peak optical resolution and deep near-to-far depth without excessive diffraction.",
  },
  {
    id: "q5-genre-macro-plane",
    category: "genre",
    relatedSlug: "/learn/genres/macro-photography",
    question:
      "Look closely at how ultra-thin the sharp focus strip becomes across this close-up insect study. Why is Manual Focus (or focus stacking) so valuable in 1:1 macro photography compared to normal daylight portraits?",
    imageSrc: "/images/photography/genres/macro-photography.jpg",
    imageAlt: "Close-up macro photograph of a wasp compound eye showing razor-thin depth of field.",
    imageCaption: "Extreme magnification shrinks sharp focus depth to mere millimeters.",
    options: [
      "Macro lenses physically disable all electronic sensors above f/2.8",
      "High magnification compresses depth of field down to millimeters, so even normal autofocus hunting easily shifts critical focus off the compound eye surface",
      "Manual focus automatically doubles light hitting the macro front element",
      "Close-up insects require shutter speeds slower than 2 full seconds",
    ],
    correctIndex: 1,
    explanation:
      "Focusing mere centimeters from a tiny subject collapses Depth of Field down to a paper-thin slice—magnifying EVF live view (5x–10x) with Manual Focus or gently rocking the camera lets you place that thin plane right on the eye facets.",
  },
  {
    id: "q5-genre-wildlife-ethics",
    category: "genre",
    relatedSlug: "/learn/genres/wildlife-photography",
    question:
      "Identify the strongest field technique visible in this golden-hour wildlife frame.",
    imageSrc: "/images/photography/genres/wildlife-photography.jpg",
    imageAlt: "Red fox photographed at low eye level on a snowy crest against deep blue backdrop.",
    imageCaption: "Analyze perspective height, focal sharpness, and subject light.",
    options: [
      "Standing upright looking straight downward onto the animal to prove scale",
      "Using an ultra-wide 14mm lens inches from the animal's snout",
      "Shooting from low eye level with telephoto compression, pinning sharp focus on the fox's illuminated eyes against clean distant bokeh",
      "Using direct on-camera pop-up flash at noon to flatten fur shadows",
    ],
    correctIndex: 2,
    explanation:
      "Dropping down to the wildlife subject's own eye height establishes immediate emotional connection while turning distant terrain into uncluttered smooth background separation.",
  },
  {
    id: "q5-genre-food-light",
    category: "genre",
    relatedSlug: "/learn/genres/food-photography",
    question:
      "When photographing freshly plated food beside an overcast daytime window indoors, which light direction creates the crispest appetizing texture across herbs, grill marks, and ceramic edges?",
    imageSrc: "/images/photography/genres/food-photography.jpg",
    imageAlt: "Seared salmon fillet lit cleanly from a side/back-side window with gentle shadows.",
    imageCaption: "Observe where window highlights reflect off the fish glaze and citrus cut.",
    options: [
      "Direct hard camera-axis flash aimed dead flat at the center of the plate",
      "Large diffused side-back window light entering from roughly 45° behind/beside the dish, optionally lifted on the shadow side with white bounce paper",
      "Overhead warm kitchen ceiling tungsten bulbs left switched on over cool daylight",
      "Total darkness plus smartphone flashlight pointed directly from below",
    ],
    correctIndex: 1,
    explanation:
      "Side-back window illumination skims cleanly across wet sauces, flaky herbs, and seared crust without glaring straight back into the lens—always turn off mismatched indoor warm kitchen bulbs to keep colors accurate.",
  },

  // === IMAGE-BASED VISUAL COMPOSITION IDENTIFICATION (5) ===
  {
    id: "q5-comp-rule-of-thirds",
    category: "composition",
    relatedSlug: "/learn/composition/rule-of-thirds",
    question:
      "Which primary composition technique structures this golden-hour outdoor portrait?",
    imageSrc: "/images/photography/genres/portrait-photography.jpg",
    imageAlt: "Smiling woman outdoors positioned clearly on the right vertical third surrounded by warm bokeh left.",
    imageCaption: "Study subject horizontal placement and background distribution.",
    options: [
      "Exact Vertical Mirror Symmetry",
      "Rule of Thirds with asymmetric environmental breathing room",
      "Flat Bird's-Eye Top-Down Minimalism",
      "Tight Constrained Geometric Tile Pattern",
    ],
    correctIndex: 1,
    explanation:
      "The subject sits squarely along the right vertical third line (eyes near the upper-right intersection), opening the left two-thirds to glowing autumn park depth.",
  },
  {
    id: "q5-comp-leading-lines",
    category: "composition",
    relatedSlug: "/learn/composition/leading-lines",
    question:
      "How do the stone walkway pavers in the lower half of this architectural twilight frame control viewer eye movement?",
    imageSrc: "/images/photography/genres/architecture-photography.jpg",
    imageAlt: "Museum twilight facade with granite walkway grooves leading toward the lit center glass doors.",
    imageCaption: "Trace the floor geometry starting from both lower corners.",
    options: [
      "They act as Strong Leading Lines funneling attention directly toward the warm illuminated doorway centerpiece",
      "They demonstrate Random Chaotic Texture breaking vertical horizons",
      "They force the viewer's eyes rapidly off the left frame margin",
      "They rely purely on shallow macro bokeh rather than geometry",
    ],
    correctIndex: 0,
    explanation:
      "Converging architectural pavers guide the viewer step-by-step from the immediate foreground bottom corners directly into the luminous glass entrance.",
  },
  {
    id: "q5-comp-symmetry-patterns",
    category: "composition",
    relatedSlug: "/learn/composition/symmetry-and-patterns",
    question:
      "Which dual compositional principles combine most strongly in this close-up natural study?",
    imageSrc: "/images/photography/genres/macro-photography.jpg",
    imageAlt: "Head-on close-up macro view showing symmetrical compound eyes filled with microscopic hexagons.",
    imageCaption: "Observe both the left/right vertical balance and close surface texture.",
    options: [
      "Rule of Thirds & Wide Panoramic Skyline",
      "Bilateral Symmetry & Repeating Hexagonal Surface Patterns",
      "High-Speed Panning Motion Blur & Negative Sky",
      "Foreground Foliage Silhouette Framing only",
    ],
    correctIndex: 1,
    explanation:
      "Shooting head-on places antennae, markings, and compound eyes symmetrically left-to-right while macro magnification highlights rhythmic repeating ommatidia facets.",
  },
  {
    id: "q5-comp-layers",
    category: "composition",
    relatedSlug: "/learn/composition/foreground-and-background",
    question:
      "Identify why this culinary tabletop frame reads with convincing three-dimensional depth instead of looking like a flat catalog cutout:",
    imageSrc: "/images/photography/genres/food-photography.jpg",
    imageAlt: "Pinch salt bowl in lower left corner, sharp hero salmon dish midground, blurred wine glasses upper right.",
    imageCaption: "Compare sharpness from bottom-left corner -> center -> upper-right background.",
    options: [
      "It strips out every background glass and herb leaving a featureless pure white void",
      "It places layered Foreground (pinch salt & thyme), Midground (hero salmon plate), and softened Background (glasses & window) depth planes",
      "It turns the plate upside down under harsh overhead flash",
      "It aligns every utensil vertically parallel at f/32",
    ],
    correctIndex: 1,
    explanation:
      "Separating Foreground props near the lower edge, crisp hero plate in the midground, and blurred stemware toward the back window establishes clear spatial depth.",
  },
  {
    id: "q5-comp-negative-space",
    category: "composition",
    relatedSlug: "/learn/composition/negative-space",
    question:
      "Why does leaving nearly half the frame as smooth twilight sky/terrain bokeh around this street commuter or wildlife portrait strengthen rather than weaken the shot?",
    imageSrc: "/images/photography/genres/wildlife-photography.jpg",
    imageAlt: "Sharp golden red fox isolated prominently against smooth clean blue negative space.",
    imageCaption: "Observe the relationship between sharp subject scale and clean open surroundings.",
    options: [
      "Negative space acts as intentional visual silence, eliminating clutter so the eye settles effortlessly onto the sunlit subject and crisp gaze",
      "Digital cameras sharpen JPEG contrast 4x faster when pixels contain only one blue tone",
      "Empty backgrounds let you shoot at 1/4 second handheld without stabilization",
      "Filling pixels with blank bokeh proves you had no longer lens available",
    ],
    correctIndex: 0,
    explanation:
      "Purposeful negative space prevents competing background edges from pulling eye attention away, elevating clarity, mood, and perceived serenity.",
  },

  // === FOCUS & OPTICAL TECHNIQUES (5) ===
  {
    id: "q5-focus-afs-vs-afc",
    category: "focus",
    relatedSlug: "/learn/focus",
    question:
      "You are tracking commuters crossing a golden sunlit crosswalk in burst mode while a yellow cab approaches slightly further back. Should you use AF-S (One-Shot) or AF-C (AI Servo), and why?",
    imageSrc: "/images/photography/genres/street-photography.jpg",
    imageAlt: "Pedestrians walking briskly left-to-right across a city crosswalk backlit by late sun.",
    imageCaption: "Analyze moving subjects crossing oblique camera depth.",
    options: [
      "AF-S, because once locked it stays frozen even if the pedestrian walks three steps forward toward the curb",
      "AF-C (Continuous AF), because it updates focus distance continuously as subjects step diagonally across the frame",
      "Manual Focus fixed strictly at minimum focusing distance",
      "Shutter Delay 10s Self-Timer with Wide Area AF",
    ],
    correctIndex: 1,
    explanation:
      "Whenever subjects walk, run, or approach obliquely at shallow or medium apertures, AF-C keeps adjusting lens motors continuously between frames rather than locking onto yesterday's distance.",
  },
  {
    id: "q5-focus-area-foliage",
    category: "focus",
    relatedSlug: "/learn/focus",
    question:
      "Suppose you raise your telephoto lens to photograph a songbird perched among bright sunflower petals or branches, and Auto Area AF keeps grabbing closer foreground petals. What adjustment solves this immediately?",
    imageSrc: "/images/photography/Aperture shutter (1)-17.jpg",
    imageAlt: "Goldfinch sharply isolated on a bright sunflower petal against blurred green backdrop.",
    imageCaption: "Compact AF box accuracy separates subject eye from foreground petals.",
    options: [
      "Raise ISO from 200 to 6400 so autofocus turns dimmer",
      "Switch from Wide/Auto Area AF to Single-Point (Small Flexible Spot) AF and steer the box directly onto the bird's eye",
      "Set Metering Mode to Spot Metering only",
      "Turn off lens image stabilization so petals blur together",
    ],
    correctIndex: 1,
    explanation:
      "Broad Wide Auto Area prioritizes whichever textured object lies closest or brightest—switching to Small Single-Point AF forces the focusing sensor to read strictly inside your chosen target window.",
  },
  {
    id: "q5-focus-compression-bokeh",
    category: "focus",
    relatedSlug: "/learn/focus",
    question:
      "Study this 24mm -> 70mm -> 135mm -> 300mm comparison slide. If you want creamy blurred background separation around a person's head-and-shoulders without owning an f/1.2 prime, which optical strategy works best alongside stepping closer?",
    imageSrc: "/images/photography/Aperture shutter (1)-59.jpg",
    imageAlt: "Four panels comparing perspective compression and background blur from 24mm to 300mm.",
    imageCaption: "Compare apparent size and softness of trees behind the portrait subject.",
    options: [
      "Zoom longer (e.g., 85mm–200mm) while stepping back slightly to frame the subject identically and putting plenty of distance between the subject and the distant trees",
      "Shoot at 16mm ultra-wide while pushing the subject's back directly touching a brick wall",
      "Close aperture tightly down to f/16 while staying far away",
      "Raise exposure compensation to +2 EV",
    ],
    correctIndex: 0,
    explanation:
      "Increasing physical separation behind your subject AND using longer focal length optics narrows background angle of view and expands out-of-focus background blur even at modest apertures like f/4–f/5.6.",
  },
  {
    id: "q5-focus-recompose-warning",
    category: "focus",
    relatedSlug: "/learn/focus",
    question:
      "Why do experienced portrait photographers prefer moving their AF joystick/touch point onto the subject's eye at f/1.4–f/1.8 rather than half-pressing center-focus and panning ('focus & recompose')?",
    options: [
      "Rotating the camera sideways after locking shifts the flat plane of focus geometrically behind the eye—causing missed iris sharpness at thin DOFs",
      "Half-pressing the shutter disables color profiles in RAW files",
      "Center focus points are limited to 1/30s maximum shutter speed",
      "Side focus points add two extra stops of lens light transmission",
    ],
    correctIndex: 0,
    explanation:
      "A lens focuses along an approximate plane perpendicular to its optical axis. Swinging the camera horizontally after locking shortens/shifts the hypotenuse distance relative to the thin depth plane at f/1.4.",
  },
  {
    id: "q5-focus-dof-distance",
    category: "focus",
    relatedSlug: "/learn/focus",
    question:
      "Which three physical controls ALL jointly govern how shallow or deep Depth of Field looks in a photograph?",
    imageSrc: "/images/photography/Aperture shutter (1)-12.jpg",
    imageAlt: "Visual f/2.8 shallow vs f/16 deep depth of field optical diagram.",
    imageCaption: "Review how optical depth responds beyond aperture dial numbers alone.",
    options: [
      "White balance Kelvin, Picture Profile contrast, and SD card write speed",
      "Lens aperture (f-stop), physical subject-to-camera focus distance, and lens focal length",
      "Electronic shutter sound, battery voltage, and histogram clipping blinkies",
      "ISO gain sensitivity, RAW bit depth, and lens hood tulip length",
    ],
    correctIndex: 1,
    explanation:
      "Depth of Field narrows with wider apertures (low f-number), shorter focus distances (stepping closer), and longer focal lengths (telephoto magnification)—ISO and Shutter Speed never change optical DOF directly.",
  },
] as const;

export function getPhase5QuizQuestions(track: QuizTrackId = "all"): readonly QuizQuestion[] {
  if (track === "all") return PHASE5_QUIZ_QUESTIONS;
  return PHASE5_QUIZ_QUESTIONS.filter((q) => q.category === track);
}
