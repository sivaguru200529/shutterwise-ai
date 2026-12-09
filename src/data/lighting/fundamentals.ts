import type { LightDirectionLesson, LightPropertyItem } from "@/types/lighting";

export const LIGHT_PROPERTIES: readonly LightPropertyItem[] = [
  {
    id: "intensity",
    title: "Light Intensity",
    simpleExplanation:
      "The raw amount of brightness reaching your subject from a light source (measured in lux, lumens, or studio Watt-seconds).",
    whyItMatters:
      "Higher intensity lets you use faster shutter speeds, lower ISO for cleaner shadows, and narrower apertures for deeper sharpness without motion blur.",
    practicalExample:
      "Direct bright outdoors sunlight allows 1/1000s at f/8 and ISO 100, whereas a shaded café corner might demand 1/125s at f/2.0 and ISO 1600.",
    commonMistake:
      "Shooting at high power or bright daylight with wide apertures like f/1.4 without raising shutter speed fast enough—causing blown white highlights.",
    howToImprove:
      "Use camera metering + highlight blinkies, adjust ISO/shutter/aperture first, or dial studio flash/LED output power down when closer.",
  },
  {
    id: "direction",
    title: "Light Direction",
    simpleExplanation:
      "The horizontal and vertical angle from which illumination strikes your subject relative to the lens axis.",
    whyItMatters:
      "Direction controls where highlights shine, where shadows land, and whether textures (wrinkles, fur, food crust, mountain ridges) look sculpted or flat.",
    practicalExample:
      "Placing a window at 90° beside a ceramic coffee mug highlights glaze texture and casts soft depth across the table, whereas camera-mounted straight flash flattens it.",
    commonMistake:
      "Leaving light strictly behind the camera on every shoot regardless of mood or texture, creating flat lifeless silhouettes or mugshot contrast.",
    howToImprove:
      "Walk 45°, 90°, and 180° around stationary subjects—or turn portrait models relative to windows—before settling exposure.",
  },
  {
    id: "quality",
    title: "Light Quality (Hard vs. Soft)",
    simpleExplanation:
      "Describes how sharply or gradually bright lit skin transitions into shadow—governed by the apparent angular size of the light source relative to the subject.",
    whyItMatters:
      "Hard small sources create crisp graphic shadow outlines emphasizing texture and drama; large diffused sources feather shadow transitions smoothly to flatter skin.",
    practicalExample:
      "Un-shaded noon sunlight casts razor shadows under eyes and curbs; stepping under sheer curtains turns the same light velvety smooth.",
    commonMistake:
      "Buying a tiny 6-inch snap-on flash diffuser expecting massive softbox softness—relative source size still remains tiny at normal portrait range.",
    howToImprove:
      "Move diffusers closer to your subject (making the light wider relative to them) or aim a small speedlight into a large white ceiling/wall.",
  },
  {
    id: "color",
    title: "Light Color & Spectrum",
    simpleExplanation:
      "Every light source emits a distinct color spectrum ranging from deep warm amber/orange hues toward crisp neutral noon white and sapphire twilight blues.",
    whyItMatters:
      "Accurate White Balance keeps skin tones natural and neutrals pure—while intentional warm or cool shifts amplify storytelling warmth or midnight melancholy.",
    practicalExample:
      "Candlelight (~1,800K) feels cozy and intimate against deep cobalt ~7,500K evening twilight outside a café window.",
    commonMistake:
      "Mixing an un-balanced warm kitchen bulb (~2,700K) directly beside cool overcast window daylight (~6,000K) across a person's face.",
    howToImprove:
      "Turn off mismatched artificial room lamps when shooting beside windows, and match White Balance to the primary dominant light source.",
  },
  {
    id: "distance",
    title: "Light Distance",
    simpleExplanation:
      "The physical spacing between the light emitter (softbox, window, or speedlight) and your subject.",
    whyItMatters:
      "Distance alters BOTH apparent softness (closer = relatively larger = softer) AND contrast falloff between the subject and background.",
    practicalExample:
      "Pulling a large 40-inch softbox within 2 feet of a portrait yields ultra-creamy light wrapping while making a gray wall 8 feet back appear near charcoal.",
    commonMistake:
      "Pushing a softbox 12 feet back across the studio trying to illuminate evenly, unintentionally turning soft wrapping light harsher.",
    howToImprove:
      "Place key diffusers close (1–2x the modifier's diameter away) for flattering wrap, or step back deliberately when illuminating full-body groups evenly.",
  },
  {
    id: "falloff",
    title: "Light Falloff (Inverse-Square Behavior)",
    simpleExplanation:
      "Light spreads out rapidly as it travels away from a localized source, causing brightness to drop steeply across short spaces near the emitter and flatten out farther away.",
    whyItMatters:
      "Understanding falloff lets you brighten a portrait without spilling onto cluttered walls behind—or light three rows of people at consistent brightness.",
    practicalExample:
      "With a bedside lamp 2 feet from a subject, shifting backward 2 feet halves/quarters brightness sharply; outdoors in sunlight (93 million miles away), stepping back 5 feet barely changes light intensity at all.",
    commonMistake:
      "Placing a single person right next to one window while the partner sits 4 feet deeper inside—leaving one person bright and the other two stops darker.",
    howToImprove:
      "Feather a close key light across your group from further back (or align both subjects at equal distance to the window plane) to equalize falloff across faces.",
  },
] as const;

export const HARD_VS_SOFT_SUMMARY = {
  ruleTitle: "The Core Law: Apparent Light Size Relative to Subject",
  explanation:
    "Absolute physical size alone does not decide shadow softness—apparent size from your subject's viewpoint does. The sun has an enormous physical diameter, yet at 93 million miles away it fills only ~0.5° of the sky, acting as a tiny hard point source. Pulling an umbrella or translucent shower curtain just two feet from a face makes that light wrap across 60°+, generating gentle feathered shadows.",
  distanceLaw:
    "As a rule of thumb, a modifier stays effectively softest at distances within roughly 1x to 2x its widest front face diameter. Beyond 3x diameter back, even large modifiers begin tightening shadow borders.",
  hardImage: {
    src: "/images/photography/genres/street-photography.jpg",
    alt: "Direct low late-afternoon sunlight casting crisp razor-sharp commuter shadows across textured asphalt.",
    caption:
      "Hard Light: Un-diffused point-source sunlight carves high-contrast shadows with unmistakable sharp edges across the street.",
  },
  softImage: {
    src: "/images/photography/lighting/window-portrait-lighting.jpg",
    alt: "Sheer-curtained indoor window casting soft diffused daylight with gradual facial shadow falloff.",
    caption:
      "Soft Light: A huge sheer-diffused window close to the sitter produces smooth, gradual cheek highlights and zero harsh shadow edges.",
  },
} as const;

export const LIGHT_DIRECTIONS: readonly LightDirectionLesson[] = [
  {
    id: "front",
    title: "Front Lighting",
    angleSummary: "0° (On-axis / near lens line)",
    definition:
      "Light originates directly behind or beside the camera pointed straight onto the facing side of the subject.",
    lightingDirection: "Strikes evenly from camera position directly onto front planes.",
    visualCharacteristics: [
      "Minimal facial or surface shadows visible to the viewer.",
      "Reduces skin texture and minimizes fine lines smoothly.",
      "Can feel two-dimensional or flat if there is zero directional contour.",
    ],
    suitableGenres: ["Beauty & ID headshots", "Bright travel portraits", "Art reproduction copy"],
    shootingInstructions: [
      "Stand with the open diffused sky or soft studio fill directly behind the lens.",
      "Place eye catchlights squarely at 12 o'clock and avoid squinting if using harsh sun.",
    ],
    commonMistakes: [
      "Confusing gentle front window light with harsh direct on-camera flash that causes oily glare and harsh back-wall shadows.",
    ],
    diagram: {
      lightAngleDeg: 0,
      elevationLabel: "Eye Level (0°)",
      softness: "soft",
    },
    imageSrc: "/images/photography/genres/macro-photography.jpg",
    imageAlt: "Even balanced front-diffused illumination revealing uniform symmetric detail without distracting cast shadows.",
    imageCaption: "Front illumination eliminates heavy cast shadows so intricate symmetric textures read cleanly.",
  },
  {
    id: "side",
    title: "Side Lighting (90° Split)",
    angleSummary: "90° (Camera-left or right)",
    definition:
      "Key light sits squarely perpendicular to the camera-subject line, flooding one side cleanly while carving depth across the other.",
    lightingDirection: "Perpendicular (~90° offset) skimming straight across planes.",
    visualCharacteristics: [
      "Strong three-dimensional relief across ridges, skin, bark, and cloth fibers.",
      "Clearly defined lit and shaded halves with elongated textural shadows.",
      "Dramatic mood ideal for storytelling and tactile products.",
    ],
    suitableGenres: ["Wildlife", "Food photography", "Landscapes", "Dramatic portraits"],
    shootingInstructions: [
      "Turn subject 90° toward a tall window or position yourself sideways relative to golden-hour sun.",
      "Add a subtle white card opposite the side key only if dark shadows turn muddy.",
    ],
    commonMistakes: [
      "Exposing solely for shadow halves and clipping bright side-lit highlights cleanly to white.",
    ],
    diagram: {
      lightAngleDeg: 90,
      elevationLabel: "Eye Level (90° Side)",
      softness: "moderate",
      showReflector: true,
    },
    imageSrc: "/images/photography/genres/wildlife-photography.jpg",
    imageAlt: "Red fox catching golden 90-degree side light illuminating warm fur side while deeper shadow depth grounds contours.",
    imageCaption: "Perpendicular warm side light reveals fur depth and eye sparkle against a dark background.",
  },
  {
    id: "split",
    title: "Split Lighting",
    angleSummary: "90° (Low fill / dark room)",
    definition:
      "An intense high-contrast variation of side lighting dividing the human face strictly down the nose midline into one lit half and one deep dark half.",
    lightingDirection: "90° strict lateral placement slightly above or equal to nose height with minimal room bounce.",
    visualCharacteristics: [
      "One eye illuminated brightly; opposite cheek drops sharply into shadow.",
      "Bold chiaroscuro intensity conveying mystery, grit, or focus.",
      "Zero distraction from uncluttered dark backgrounds.",
    ],
    suitableGenres: ["Musician portraits", "Low-key fitness & athlete portraits", "Monochrome art"],
    shootingInstructions: [
      "Place key light strictly perpendicular (~90°) slightly angled away from your backdrop wall to avoid bright spill.",
      "Move black foam core or keep walls distant so room light cannot bounce back onto the shadow cheek.",
    ],
    commonMistakes: [
      "Positioning key too far behind the ear, turning the far side of the nose completely black including the second eye catchlight when a sliver of glow was needed.",
    ],
    diagram: {
      lightAngleDeg: -90,
      elevationLabel: "Eye Level (90° Strict Split)",
      softness: "hard",
    },
    imageSrc: "/images/photography/lighting/softbox-studio-setup.jpg",
    imageAlt: "Studio key softbox setup staged beside a dark seamless backdrop ready for directional half-face side modeling.",
    imageCaption: "Directional side key placement beside dark seamless paper maximizes left-to-right facial shadow modeling.",
  },
  {
    id: "rembrandt",
    title: "Rembrandt Lighting",
    angleSummary: "45° lateral · Raised above eyes",
    definition:
      "Named after Dutch painter Rembrandt, this classic portrait technique illuminates one side of the face fully while casting the nose shadow downward diagonally just far enough to merge with the shadow cheek—trapping an unmistakable illuminated triangle of light beneath the shadow eye.",
    lightingDirection: "Roughly 45°–60° to the side and raised 30°–45° downward onto the face.",
    visualCharacteristics: [
      "Signature small golden light triangle under the eye on the darker cheek side.",
      "Rich eye catchlight preserved inside BOTH eyes despite strong moody contrast.",
      "Slimming facial shape with painterly classic elegance.",
    ],
    suitableGenres: ["Classic portrait", "Editorial storytelling", "Actor headshots"],
    shootingInstructions: [
      "Set key roughly 45° sideways and slightly forward above eye height pointing downward.",
      "Watch the subject's shadow-side cheek closely while pivoting the light slightly toward the back until nose shadow touches cheek shadow, leaving a crisp triangle underneath the eye.",
    ],
    commonMistakes: [
      "Placing key light too low (no downward triangle forms) or failing to raise eye catchlight inside the shadow eye socket.",
    ],
    diagram: {
      lightAngleDeg: -50,
      elevationLabel: "Raised 40° (Rembrandt)",
      softness: "moderate",
      showReflector: true,
    },
    imageSrc: "/images/photography/lighting/window-portrait-lighting.jpg",
    imageAlt: "Soft 45-degree directional side key modeling near cheek with gentle falloff into shadow cheek.",
    imageCaption: "Classic 45° lateral placement shifts cheek illumination gradually; raising a focused key tighter narrows the cheek glow into a crisp Rembrandt triangle (see diagram).",
  },
  {
    id: "loop",
    title: "Loop Lighting",
    angleSummary: "30°–45° · Slightly above eyes",
    definition:
      "One of the most flattering everyday portrait setups: an elevated off-axis key creates a tiny gentle downward shadow loop curving from the edge of the nose slightly onto the cheek WITHOUT touching the outer cheek shadow.",
    lightingDirection: "Roughly 30°–45° off camera axis, elevated ~25°–35° above eye height.",
    visualCharacteristics: [
      "Natural soft nasal contour with pleasing cheek highlight modeling.",
      "Wide eye catchlights sparkling comfortably near 10 or 2 o'clock.",
      "Flattering across nearly all facial shapes with accessible shadows.",
    ],
    suitableGenres: ["Modern portraits", "Corporate headshots", "Engagement & family photos"],
    shootingInstructions: [
      "Raise your softbox or locate an off-axis window slightly above eye level so shadows dip gently downward.",
      "Keep the key forward enough that the nose shadow stays separated as a small curved loop rather than merging across the cheek.",
    ],
    commonMistakes: [
      "Dropping key light too low (pushing shadows sideways across ears) or sliding light too far overhead (dropping shadow straight beneath nostrils like Butterfly).",
    ],
    diagram: {
      lightAngleDeg: -38,
      elevationLabel: "Slightly Elevated 30° (Loop)",
      softness: "soft",
    },
    imageSrc: "/images/photography/lighting/loop-lighting.jpg",
    imageAlt: "Studio portrait illuminated smoothly from an elevated off-axis angle showing clean facial contouring and catchlights.",
    imageCaption: "Slightly elevated 35° off-axis placement shapes cheekbones naturally without deep moody shadow pools.",
  },
  {
    id: "butterfly",
    title: "Butterfly (Paramount) Lighting",
    angleSummary: "0° center · High 45° overhead",
    definition:
      "Centered directly over the camera axis pointing downward (~35°–45°), sculpting cheekbones and jawline symmetrically while forming a crisp little butterfly-shaped shadow directly centered underneath the nose.",
    lightingDirection: "Directly inline with lens vertically raised above subject forehead height.",
    visualCharacteristics: [
      "Balanced, glamorous symmetrical highlights across nose bridge, forehead, and cheeks.",
      "Crisp small dark wing shadow right beneath nostrils (never covering upper lip!).",
      "Defined jawline shadow carving clean separation from the neck.",
    ],
    suitableGenres: ["Beauty & cosmetics", "Fashion beauty", "Glamour studio portraits"],
    shootingInstructions: [
      "Center key light directly above your lens line looking downward.",
      "Optionally add a silver/white reflector held gently just below waist level ('clamshell' fill) to soften under-chin depth.",
    ],
    commonMistakes: [
      "Pushing overhead light too steeply straight downward—dragging the nose shadow awkwardly down across the upper lip or drowning eyes in black sockets.",
    ],
    diagram: {
      lightAngleDeg: 0,
      elevationLabel: "High Centered 45° Above Lens",
      softness: "soft",
      showReflector: true,
      reflectorAngleDeg: 10,
    },
    imageSrc: "/images/photography/lighting/butterfly-lighting.jpg",
    imageAlt: "Centered beauty portrait showing symmetrical cheekbone shine and subtle butterfly shadow centered under nostrils.",
    imageCaption: "Symmetrical central high key light carves clean cheekbones and leaves a tiny centered nose shadow.",
  },
  {
    id: "backlighting",
    title: "Backlighting",
    angleSummary: "180° behind subject",
    definition:
      "Main light source stands directly behind the subject aimed back toward the camera lens—either silhouetting foreground figures dramatically or wrapping subjects in radiant translucent glow.",
    lightingDirection: "Behind subject facing camera (~150°–200° zone).",
    visualCharacteristics: [
      "Striking silhouette outline if exposed strictly for bright sky/background.",
      "Translucent warm glow slicing brightly through thin leaves, petals, smoke, drinks, or hair.",
      "Lower contrast hazy flare aesthetic when rays skim front glass elements.",
    ],
    suitableGenres: ["Golden hour silhouettes", "Food & beverage transparency", "Editorial portraits"],
    shootingInstructions: [
      "Point lens carefully toward low sunset or glowing bright window behind your target.",
      "Choose look deliberately: meter highlights (`-EV`) for bold pure silhouette, OR add front bounce/reflector (`+EV` on face) for luminous airy portraits.",
    ],
    commonMistakes: [
      "Letting automated Evaluative metering average everything muddy gray—losing neither rich blacks nor luminous face glow.",
    ],
    diagram: {
      lightAngleDeg: 180,
      elevationLabel: "Low Horizon Behind Subject",
      softness: "hard",
      showReflector: true,
      reflectorAngleDeg: 20,
    },
    imageSrc: "/images/photography/lighting/backlighting-silhouette.jpg",
    imageAlt: "Dramatic sunset horizon backlighting turning hillside person silhouette black with glowing amber profile rim.",
    imageCaption: "Exposing for intense warm sky highlights transforms foreground figures into crisp graphic silhouettes.",
  },
  {
    id: "rim",
    title: "Rim / Edge Lighting",
    angleSummary: "135°–165° rear off-axis",
    definition:
      "Targeted rear-side backlight carving a razor-thin bright silver or golden line tightly along silhouettes, fur whiskers, shoulders, or dark glassware to separate subjects crisply from dark backgrounds.",
    lightingDirection: "Rear diagonal edge behind subject (often stripped/gridded so spill misses face/lens).",
    visualCharacteristics: [
      "Luminous bright outline lifting dark clothing/hair off charcoal or shadow backgrounds.",
      "Preserves darker shadowy subject interior while celebrating outer contour edge.",
      "Can pair cleanly with soft front key fill in three-point setups.",
    ],
    suitableGenres: ["Low-key portraits", "Studio product bottles", "Athletic figures", "Hair highlights"],
    shootingInstructions: [
      "Tuck a second small accent flash or open sky slit ~145° behind your subject outside the frame.",
      "Flag lens flare with a lens hood so contrast stays snappy and deep blacks stay crisp.",
    ],
    commonMistakes: [
      "Making rim power 2–3 stops brighter than front face exposure—creating distracting nuclear glowing ears.",
    ],
    diagram: {
      lightAngleDeg: -145,
      elevationLabel: "Rear Edge 145° (Rim Key)",
      softness: "hard",
      secondaryRimAngleDeg: 145,
    },
    imageSrc: "/images/photography/genres/portrait-photography.jpg",
    imageAlt: "Warm sunset golden hair rim light separating curly hair outline cleanly against darker blurred autumn park path.",
    imageCaption: "Rear golden rim illumination outlines curls brightly while leaving soft shaded exposure on the subject's front face.",
  },
  {
    id: "top",
    title: "Top (Overhead) Lighting",
    angleSummary: "Directly overhead (90° zenith)",
    definition:
      "Illumination shining straight down from directly overhead—common under 12 PM outdoor sun, fluorescent ceilings, or soft beauty overhead booms.",
    lightingDirection: "Vertical zenith beaming straight downward onto horizontal planes.",
    visualCharacteristics: [
      "Emphasizes shoulders, crown hair, table tops, and upright bowls cleanly.",
      "Hard noon sunlight forms deep dark brow/nose/chin shadows ('raccoon eyes').",
      "Soft overhead boom boxes create dreamy smooth flat-lay food & fashion lighting.",
    ],
    suitableGenres: ["Flat-lay tabletop food", "Studio fashion clamshell", "Dramatic stark chiaroscuro"],
    shootingInstructions: [
      "When shooting overhead outdoors at midday, tilt faces gently slightly upward or insert open shade / white lower reflector fill to rescue eye sockets.",
      "For flat lays inside, soften overhead LED or boom softbox generously.",
    ],
    commonMistakes: [
      "Leaving portrait sitters gazing straight ahead under bare midday ceiling downlights.",
    ],
    diagram: {
      lightAngleDeg: 15,
      elevationLabel: "90° Directly Overhead",
      softness: "hard",
    },
    imageSrc: "/images/photography/genres/street-photography.jpg",
    imageAlt: "High crisp directional outdoor daylight creating defined shadows directly beneath commuters on a street crossing.",
    imageCaption: "High directional sun creates tight ground shadows; moving light overhead indoors shifts highlights sharply onto crowns and table tops.",
  },
  {
    id: "underlighting",
    title: "Underlighting (Horror / Upward Fill)",
    angleSummary: "0° center · Angled upward from below",
    definition:
      "Reverses Mother Nature completely by aiming a strong key upward from beneath waist/chin height toward the ceiling.",
    lightingDirection: "Located lower than subject chin pointed upward across nostrils and brow ridges.",
    visualCharacteristics: [
      "Eerie unnatural inversion throwing weird upward nose and eyebrow shadows.",
      "Deep dramatic campfire, stage spotlight, or Halloween cinematic suspense mood.",
      "Conversely—subtle LOW-power soft under-fill (silver card/beauty clamshell) rescues dark neck wrinkles!",
    ],
    suitableGenres: ["Theatrical drama / thriller", "Campfire scenes", "Gentle low-power beauty fill only"],
    shootingInstructions: [
      "For dramatic spooky tension: place lone hard key at waist height pointing up under the chin in a dark room.",
      "For flattering fashion beauty: NEVER make bottom light your bright primary key—keep chin bounce 1–2 stops dimmer than main top key.",
    ],
    commonMistakes: [
      "Making an under-chin silver reflector too blindingly bright, overpowering overhead eyebrow shadows unnaturally.",
    ],
    diagram: {
      lightAngleDeg: 0,
      elevationLabel: "Below Chin · Aimed Upward",
      softness: "hard",
    },
    imageSrc: "/images/photography/lighting/reflector-fill-setup.jpg",
    imageAlt: "Assistant crouching with collapsible upward silver-white reflector adding controlled soft fill under model's chin.",
    imageCaption: "Low-powered upward bounce gently lifts under-eye shadows—whereas an un-balanced strong key from below reverses natural shadows dramatically.",
  },
] as const;
