import type { LightingChallenge } from "@/types/lighting";

export const LIGHTING_CHALLENGES: readonly LightingChallenge[] = [
  {
    id: "challenge:window-portrait",
    number: 1,
    title: "Window-Light Portrait Modeling",
    objective:
      "Create a natural indoor portrait beside a window using purely indirect daylight with soft wrapping cheek falloff and zero mixed-color bulb casts.",
    requiredEquipment: ["Camera or phone", "Large daylight window (sheer curtain optional)", "Neutral room space"],
    steps: [
      "Switch off EVERY overhead ceiling lamp and bedside yellow lamp inside the room.",
      "Seat your subject ~2–3 feet away facing ~45° slightly toward the window glass.",
      "Stand roughly between window edge and subject camera angle, focus sharply on the near eye, and capture both bright-side clarity and gentle far-cheek shadow roll-off.",
    ],
    expectedResult:
      "A creamy, dimensional portrait featuring natural skin tones, soft feathered jaw shadows, and generous bright catchlights inside the irises.",
    whatToObserve:
      "Notice how sliding the subject just 3 feet deeper away from the glass rapidly darkens background walls while flattening contrast.",
    selfAssessmentChecklist: [
      "Switched off artificial yellow room ceiling lights",
      "Clear catchlights visible inside eyes",
      "Smooth soft falloff across far cheek (no sharp harsh edges)",
    ],
    aiMentorPrompt:
      "Review my indoor window portrait setup: how far should my subject sit from the glass to get softer cheek falloff vs moody dark background?",
  },
  {
    id: "challenge:side-lighting-object",
    number: 2,
    title: "90° Side-Light Texture Study",
    objective:
      "Reveal maximum surface texture on a weathered wood grain, textured ceramic mug, citrus fruit, or artisan bread using strict 90° lateral illumination.",
    requiredEquipment: ["Camera", "Side window or stationary table lamp", "Textured everyday object"],
    steps: [
      "Place your textured object on a matte surface directly perpendicular (`90°`) to a window or bare single lamp.",
      "Take Shot #1 straight FRONT-lit (standing right next to light pointing away from it).",
      "Take Shot #2 strictly SIDE-lit (`90°` perpendicular to light rays) and expose slightly for bright highlight peaks.",
    ],
    expectedResult:
      "Shot #2 bursts immediately with carved three-dimensional micro-shadows hiding inside crumbs, crevices, or fabric weave compared to flat Shot #1.",
    whatToObserve:
      "Observe long cast shadow direction opposite light rays and dramatic surface relief jumping cleanly off every micro-ridge.",
    selfAssessmentChecklist: [
      "Captured comparison pair (Front vs 90° Side light)",
      "Surface texture visibly sharper & deeper in side-lit shot",
      "Bright lit edge not clipped pure blown-out white",
    ],
    aiMentorPrompt:
      "Why does 90-degree side lighting dramatically increase perceived micro-texture on ceramics, skin, and fabric?",
  },
  {
    id: "challenge:hard-vs-soft",
    number: 3,
    title: "Hard Light vs. Soft Light Comparison",
    objective:
      "Prove the apparent light-size law visually by modifying ONE tiny harsh light source with household diffusion.",
    requiredEquipment: ["Camera", "Single small desk lamp or bright afternoon window beam", "White baking parchment or sheer white cloth"],
    steps: [
      "Place a subject/doll/mug 3 feet away from a bare small bulb/direct sunbeam and shoot Frame #1 (Hard Light).",
      "Hold a large sheet of frosted parchment/diffuser cloth roughly 8 inches away in front of the subject between them and the source, re-meter cleanly, and shoot Frame #2 (Soft Light).",
      "Compare close-up shadow border sharpness across nose/edge surfaces side by side.",
    ],
    expectedResult:
      "Frame #1 shows crisp black-edged cut shadows; Frame #2 melts shadow borders softly with smoother rounded reflections.",
    whatToObserve:
      "Inspect the exact transition width (`penumbra`) right between bright highlight and dark shadow.",
    selfAssessmentChecklist: [
      "Kept subject and lamp position steady while adding diffusion",
      "Frame #1 displays crisp knife-edge shadow outlines",
      "Frame #2 softens shadow edge transition smoothly",
    ],
    aiMentorPrompt:
      "I tested diffusing a small lamp up close vs leaving it bare—can you explain the penumbra size physics behind the smoother shadows?",
  },
  {
    id: "challenge:backlight-silhouette",
    number: 4,
    title: "Graphic Backlight Silhouette",
    objective:
      "Use clean bright background light behind an unmistakable profile to render a vivid dark silhouette framed with subtle rim light.",
    requiredEquipment: ["Camera with exposure compensation / manual dial", "Bright sunset sky OR bright sunlit window/doorway"],
    steps: [
      "Place a subject with distinct profile contours (raised hand, brimmed hat, bicycle frame, leaping jumper) directly blocking bright afternoon sky or sunset glow.",
      "Dial `-1.5` to `-2.5 EV` exposure compensation (or expose strictly for sky colors in Manual) so midtone foreground skin intentionally drops nearly black.",
      "Keep subject profile cleanly separated against uninterrupted bright sky without dark clutter overlapping their head outline.",
    ],
    expectedResult:
      "Crisp razor silhouette outline etched boldly against vibrant orange/blue sky with zero distracting noisy dark foreground overlap.",
    whatToObserve:
      "Notice why clear side profile framing avoids merging arms into torsos once interior facial detail turns silhouette black.",
    selfAssessmentChecklist: [
      "Metered specifically for bright sky rather than averaged dark figure",
      "Distinct recognizable profile with zero clutter touching silhouette outline",
      "Vibrant colorful sky highlights preserved without white blowout",
    ],
    aiMentorPrompt:
      "When creating a dramatic silhouette with backlighting, how should I pose profiles and meter exposure so edges stay ultra clean?",
  },
  {
    id: "challenge:reflector-fill",
    number: 5,
    title: "Passive Reflector Shadow Fill",
    objective:
      "Eliminate muddy under-eye or far-cheek shadows without turning on any second powered light—using a plain DIY bounce card or 5-in-1 silver/white reflector.",
    requiredEquipment: ["Camera", "White foam board / large white towel / silver 5-in-1 reflector", "Side window or outdoor shade"],
    steps: [
      "Position your model/object side-lit by a window or open awning with a clear dark shadow opposite the light.",
      "Capture Control Shot #1 with NO bounce on the dark side.",
      "Tilt a white board (gentle neutral lift) or silver side (snappier catchlight lift) ~1–2 feet opposite key light facing back at shadows for Shot #2.",
    ],
    expectedResult:
      "Shadow cheek recovers natural glowing detail cleanly while keeping pleasant directional 3D contour instead of becoming flat daylight.",
    whatToObserve:
      "Watch live angle changes as you slowly rock the bounce panel closer vs farther—real-time WYSIWYG shadow ratio control!",
    selfAssessmentChecklist: [
      "Captured before/after bounce comparison frames",
      "Reflected fill brightens dark side cleanly without erasing all shadows",
      "Observed catchlight sparkle brightening shaded eye/object",
    ],
    aiMentorPrompt:
      "Compare white foam board vs silver foil bounce vs gold reflector in photography—which fits everyday portraits best?",
  },
  {
    id: "challenge:food-window-light",
    number: 6,
    title: "Appetizing Side-Backlit Food Framing",
    objective:
      "Illuminate textured food beside a window using side-backlighting (`10–12 o'clock`) so moist glazes sparkle without flat glare.",
    requiredEquipment: ["Camera", "Fresh plated dish / cold drink condensation glass", "White sheet of paper (optional bounce)", "Daylight side window"],
    steps: [
      "Switch off artificial indoor kitchen overhead lights.",
      "Stage plate cleanly right alongside a window with light striking roughly `100°–125°` from behind-sideways.",
      "Add upright folded white napkin/card just out of frame on the darker camera side to brighten dark plate front lightly.",
    ],
    expectedResult:
      "Warm glowing gloss catches across herbs, crust moisture, and steam while deep cast shadows extend appetizingly toward the camera corners.",
    whatToObserve:
      "Compare wet sauce texture catching backward grazing rays vs dull flat glare produced when camera stands inline with window.",
    selfAssessmentChecklist: [
      "Window illumination comes behind-and-sideways relative to lens",
      "Zero yellowish indoor mixed-light ceiling tint",
      "Crisp surface sheen visible across plated herbs/moisture",
    ],
    aiMentorPrompt:
      "Give me practical tips for composing a 45-degree food photo beside a kitchen window with zero studio flash gear.",
  },
  {
    id: "challenge:low-key-portrait",
    number: 7,
    title: "Dramatic Low-Key Chiaroscuro Portrait",
    objective:
      "Harness distance falloff and directional light in a normal bedroom to transform bright light-colored room walls nearly pitch black behind a dramatic portrait.",
    requiredEquipment: ["Camera in Manual mode", "Narrow window blind slit OR bedside lamp / gridded softbox", "Dark clothing for sitter"],
    steps: [
      "Pull sitter at least 6–8 feet FORWARD away from dark/dim room rear wall; place single narrow side light CLOSE (`1–2 ft`) beside face (`90°` split or `45°` Rembrandt).",
      "Meter strictly for bright illuminated cheek skin (`e.g. f/2.8, 1/200s, ISO 200`) so room background receives 3–4+ stops LESS light via inverse-square falloff!",
      "Keep stray ceiling lights switched dark.",
    ],
    expectedResult:
      "Bold illuminated skin tones popping sharply out of velvety dark shadows even without owning black vinyl studio backdrop rolls.",
    whatToObserve:
      "Notice how pulling key light right beside the face while stepping subject forward turns an average tan room wall nearly black!",
    selfAssessmentChecklist: [
      "Key light positioned close to sitter while background sits far behind",
      "Exposed cleanly for lit skin highlight cheek (`no overexposure`)",
      "Background drops significantly darker than subject",
    ],
    aiMentorPrompt:
      "How does the inverse-square law help me create a dark low-key portrait inside a bright normal white bedroom?",
  },
  {
    id: "challenge:golden-hour-session",
    number: 8,
    title: "Golden Hour White Balance & Flare Session",
    objective:
      "Capture warm authentic late-day golden light while deliberately choosing between Daylight White Balance lock and rim-light exposure control.",
    requiredEquipment: ["Camera or smartphone", "Open horizon park/street during final hour before sunset", "Lens hood / shielding card"],
    steps: [
      "Set White Balance intentionally to Daylight (`~5,500K`) instead of Auto WB so camera never erases warm orange rays back toward dull gray.",
      "Position your subject facing AWAY from sunset (`backlight`) catching glowing rim hair halo, using `-0.3` to `+1.0 EV` dial carefully depending on face fill preference.",
      "Try one frame shading front glass slightly with your hand/hood (`crisp deep contrast`) vs letting tiny sun sliver skim lens edge (`dreamy warm haze`).",
    ],
    expectedResult:
      "Glowing golden rim separation, warm natural golden hues preserved truthfully across files, and deliberate optical contrast choice.",
    whatToObserve:
      "Compare identical sunset shots using Auto WB vs fixed Daylight (`5,500K`)—notice how Auto cools down vivid golden sunsets!",
    selfAssessmentChecklist: [
      "Captured during final ~45 minutes before sunset",
      "Locked White Balance cleanly (`Daylight` or warm custom K) preserving true warmth",
      "Tested intentional flare shielding vs atmospheric glow",
    ],
    aiMentorPrompt:
      "Why do landscape and golden hour photographers often use Daylight White Balance instead of Auto WB at sunset?",
  },
] as const;
