import type { FocusTechniqueLesson, FocusSlug } from "@/types/photography";

export const FOCUS_TECHNIQUE_LESSONS: readonly FocusTechniqueLesson[] = [
  {
    slug: "single-autofocus",
    title: "Single Autofocus (AF-S / One-Shot)",
    cameraModeBadge: "AF-S / ONE-SHOT",
    summary:
      "Locks focus firmly onto one stationary distance when you half-press the shutter button (or press AF-ON) and holds that exact plane until you take the shot or release the button.",
    howItWorks:
      "Once the camera phase-detect or contrast-detect system confirms sharpness on the active point, autofocus motors stop moving. Most cameras emit a focus confirmation beep or green box and hold the focal distance steady even if you slightly recompose.",
    idealUseCases: [
      "Posed portraits and headshots where the subject stands relatively still.",
      "Architecture, product flat-lays, and food dishes mounted on a tripod or steady support.",
      "Stationary landscapes focusing one-third into the frame before fine-tuning framing.",
    ],
    practicalExample: {
      scenario: "Golden hour stationary portrait standing still by a park tree.",
      recommendedSettings: "AF-S (One-Shot) + Single Point or Eye Detect on nearest iris, f/2.0, 1/320s",
      techniqueTip:
        "Wait—avoid 'focus and recompose' over wide distances at f/1.4–f/1.8! Instead move your joystick/touchscreen AF point directly onto the subject's eye so rotating the camera does not shift the focal plane forward off the iris.",
    },
    whenToAvoid:
      "Do not rely on Single AF for children running, birds in flight, approaching athletes, or swaying windblown flowers—by the time you press the shutter fully, the subject has moved out of your thin sharp plane.",
    visualExample: {
      imageSrc: "/images/photography/genres/portrait-photography.jpg",
      altText: "Golden hour portrait showing crisp focus locked onto the subject's eyes.",
      caption:
        "Stationary portrait: Single Autofocus locks accurately on the front eye without hunting between shots.",
    },
    suggestedAiPrompt:
      "Why does 'focus and recompose' sometimes cause slight back-focus errors when shooting wide open at f/1.4 or f/1.8?",
  },
  {
    slug: "continuous-autofocus",
    title: "Continuous Autofocus (AF-C / AI Servo)",
    cameraModeBadge: "AF-C / AI SERVO",
    summary:
      "Re-calculates distance and drives focus motors non-stop as long as the shutter half-press or AF-ON button stays held down, predicting moving subject trajectories millisecond by millisecond.",
    howItWorks:
      "Unlike AF-S, the camera never stops updating focus or waits for a final static lock. Modern mirrorless sensors analyze velocity toward or away from the lens (and between frame bursts) to keep sprinters, wildlife, or toddlers tracked sharp across burst sequences.",
    idealUseCases: [
      "Sports athletes sprinting, jumping, cycling, or cutting sideways.",
      "Street photography capturing pedestrians striding cleanly across crosswalks.",
      "Wildlife walking or flying, weddings, pets, and active kids.",
    ],
    practicalExample: {
      scenario: "Track sprinter accelerating toward a camera along the outer bend.",
      recommendedSettings: "AF-C (AI Servo) + Tracking Zone + 1/2000s, High Continuous Burst",
      techniqueTip:
        "Switch 'Focus Priority' vs 'Release Priority' wisely in custom menus—Release+Focus balances continuous burst responsiveness while avoiding completely out-of-focus early frames.",
    },
    whenToAvoid:
      "Tripod macro photography, copying documents/artwork flat-on, or long exposures in pitch darkness where hunting between tiny low-contrast movements could shift precision.",
    visualExample: {
      imageSrc: "/images/photography/genres/sports-photography.jpg",
      altText: "Track runner captured sharply mid-air while sprinting fast toward the lens plane.",
      caption:
        "AF-C tracks continuous forward athlete velocity frame-by-frame during burst capture.",
    },
    suggestedAiPrompt:
      "What is Back-Button Autofocus (AF-ON) combined with AF-C, and why do many sports and wildlife photographers prefer it?",
  },
  {
    slug: "manual-focus",
    title: "Manual Focus (MF) & Focus Peaking",
    cameraModeBadge: "MF + PEAKING",
    summary:
      "Disengages autofocus motors completely so you turn the lens focus helicoid ring by hand, trusting magnification loupes, distance scales, or bright Focus Peaking outlines to place sharpness with surgical precision.",
    howItWorks:
      "Autofocus sensors need light and edge contrast to calculate distance. In dark astrophotography, 1:1 macro magnification, shooting through chain-link cages/glass, or deliberate tripod lockups, manual focus stays completely immune to camera hunting.",
    idealUseCases: [
      "True 1:1 macro photography where depth of field shrinks to thinner than a millimeter.",
      "Milky Way night skies, northern lights, and dark fireworks (magnify 10x on a bright distant star).",
      "Shooting wildlife or sports behind wire fences, zoo mesh, or rainy car windshields.",
    ],
    practicalExample: {
      scenario: "Close-up macro insect study where autofocus repeatedly grabs foreground bristles.",
      recommendedSettings: "MF + Red/Amber Focus Peaking High + 5x–10x EVF Zoom, f/11, Flash/Tripod",
      techniqueTip:
        "In 1:1 macro, lock focus ring roughly at target magnification and rock your camera millimeter by millimeter (or glide a macro focusing rail) until Focus Peaking lights up right along the compound eye surface.",
    },
    whenToAvoid:
      "Fast unpredictable sports, candid street reactions, or moving pets unless pre-focused on a fixed pavement zone ('zone focusing').",
    visualExample: {
      imageSrc: "/images/photography/genres/macro-photography.jpg",
      altText: "Extreme close-up insect portrait showing crystalline hexagonal eyes isolated with narrow focus plane.",
      caption:
        "At extreme macro ratios, Manual Focus with EVF magnification places razor sharpness accurately across delicate eye facets.",
    },
    suggestedAiPrompt:
      "How do I set up Focus Peaking and zone focusing (hyperfocal pre-focus) for fast manual-lens street photography?",
  },
  {
    slug: "focus-points-and-area",
    title: "Focus Points & AF Area Selection",
    cameraModeBadge: "AREA MODES",
    summary:
      "Choosing AF Area Mode tells your camera WHICH region of the sensor frame it is allowed to inspect for crisp distance locking—ranging from a pinpoint single square to expanding zones or full wide-frame auto.",
    howItWorks:
      "In Wide/Auto Area, the camera picks whatever high-contrast object sits closest to the camera—frequently mistaking a twig, shoulder, or microphone for your subject. Tightening down to Single-Point / Flexible Spot overrides guessing cleanly.",
    idealUseCases: [
      "Pinpoint / Single-Point AF: Shooting small songbirds hidden inside dense branches, product logos, or still portraits.",
      "Zone / Expand AF (3x3 or 5x5): Erratic flying birds, basketball, or skaters who stay inside one part of the frame.",
      "Wide / All-Area + Subject Detection: Open clean skies or unobstructed runways where contrast separation is unmistakable.",
    ],
    practicalExample: {
      scenario: "Wild bird perched behind foreground tall stems or yellow flower petals.",
      recommendedSettings: "AF-S or AF-C + Small Single Point AF placed strictly over the eye/head",
      techniqueTip:
        "Never leave Wide Auto AF active around foreground bushes, glass railings, or crowds—shrink to Small Spot so the camera ignores closer branches.",
    },
    whenToAvoid:
      "Using tiny Single-Point AF against blank sky when a swift bird is banking across the whole frame—a slightly wider Expand/Zone area keeps the target inside the sensing grid.",
    visualExample: {
      imageSrc: "/images/photography/Aperture shutter (1)-17.jpg",
      altText: "Yellow goldfinch perched atop a sunflower separated from soft green background bokeh.",
      caption:
        "Selecting a compact Single Point lets the autofocus lock specifically onto the bird's eye rather than the surrounding yellow flower petals.",
    },
    suggestedAiPrompt:
      "Compare Single-Point AF, Zone AF, and Wide/Tracking AF: which three situations fit each mode best?",
  },
  {
    slug: "subject-tracking",
    title: "AI Subject Detection & Eye Tracking",
    cameraModeBadge: "EYE / TRACKING",
    summary:
      "Uses real-time pattern recognition inside camera processors to recognize human eyes, animal faces, birds, cars, and trains, gripping focus continuously onto them even as they weave across thirds.",
    howItWorks:
      "When enabled alongside AF-C, Subject Tracking maps color, texture, distance depth, and biological eye/head patterns—transferring smoothly from Pupil Detect -> Eye -> Head -> Torso automatically if a person briefly turns sideways.",
    idealUseCases: [
      "Running portraits, wedding aisles, and children playing unpredictably at wide f/1.4–f/2.8 apertures.",
      "Wildlife in open fields and birds gliding past varying backgrounds.",
      "Motorsports cars, trains, or cyclists approaching swiftly along curved tracks.",
    ],
    practicalExample: {
      scenario: "Red fox pausing on a snowy crest before turning its head sideways toward twilight forest.",
      recommendedSettings: "AF-C + Animal Eye Detection + Tracking Sensitivity balanced against sudden background twigs",
      techniqueTip:
        "Remember you still choose WHICH subject wins when 5 people enter the frame—tap the person's face on screen or place your initial Zone box over the hero first.",
    },
    whenToAvoid:
      "Statues, abstract textures, food close-ups (where Eye-AF cannot recognize anything biological), or busy crowded streets where the camera latches onto random background bystanders.",
    visualExample: {
      imageSrc: "/images/photography/genres/wildlife-photography.jpg",
      altText: "Wild red fox with tack-sharp sunlit eyes against smooth background bokeh.",
      caption:
        "Animal Eye Tracking locks swiftly onto the sharp sunlit pupil even as the wild animal turns cleanly in dim twilight.",
    },
    suggestedAiPrompt:
      "When can Eye-AF get confused outdoors, and how do I pair Tracking Sensitivity custom settings to prevent focus jumping to background trees?",
  },
  {
    slug: "depth-of-field-control",
    title: "Controlling Depth of Field (Optical Sharpness Zone)",
    cameraModeBadge: "DOF GEOMETRY",
    summary:
      "Depth of Field (DOF) defines how far in front of and behind your exact focus plane details still look acceptably crisp—governed by three equal physical levers, NOT just f-stop alone.",
    howItWorks:
      "Three variables expand or compress sharpness depth: (1) Aperture diameter (f/1.8 is razor shallow; f/11–f/16 is deep), (2) Subject distance (closer focus shrinks depth dramatically; stepping back widens it), and (3) Focal length magnification (telephoto compresses the apparent plane).",
    idealUseCases: [
      "Shallow DOF (f/1.8–f/2.8, close range): Single portraits, plated dish close-ups, petals isolated cleanly.",
      "Balanced Medium DOF (f/4.0–f/7.1): Group family rows, street storytelling retaining identifiable shop signage.",
      "Deep DOF (f/8–f/13, wide lens + focused ~1/3 up frame): Grand landscapes linking crisp foreground stones to peaks.",
    ],
    practicalExample: {
      scenario: "Comparing wide-open background blur vs deep sharp vista across the exact same scene.",
      recommendedSettings: "Test f/2.8 vs f/11 on stationary tripod or pair landscape wide f/8–f/11 with 1/3 hyperfocal placement",
      techniqueTip:
        "Remember DOF extends asymmetrically at normal shooting ranges (~1/3 in front of the focus point and ~2/3 behind)—never focus purely on the distant horizon when foreground rocks also need sharpness!",
    },
    whenToAvoid:
      "Stopping all the way down to f/22 or f/32 without need—extreme tiny holes trigger light wave diffraction softening every fine detail across the whole image while demanding high ISO or slow shutter speeds.",
    visualExample: {
      imageSrc: "/images/photography/Aperture shutter (1)-12.jpg",
      altText: "Comparison graphic contrasting shallow depth of field at f/2.8 against deep depth of field at f/16.",
      caption:
        "Slide comparison illustrating shallow background tree melt at f/2.8 versus crisp foreground-to-horizon detail at f/16.",
    },
    suggestedAiPrompt:
      "Beyond aperture alone, explain how stepping closer vs stepping farther back changes Depth of Field at the exact same f-stop.",
  },
  {
    slug: "background-separation",
    title: "Achieving Clean Background Separation & Bokeh",
    cameraModeBadge: "SEPARATION",
    summary:
      "Smooth creamy bokeh depends just as heavily on subject-to-background physical distance and lens compression as it does on buying an expensive fast f/1.4 lens.",
    howItWorks:
      "To melt a busy city fence, bright café glare, or dense thicket into gentle color washes, follow the golden spacing geometry: bring your camera relatively close to the subject while keeping lots of physical room BEHIND the subject toward the backdrop.",
    idealUseCases: [
      "Shooting portraits outdoors with foliage or street lights sitting 20+ feet behind the person rather than right against a brick wall.",
      "Photographing wildlife or sports with 135mm–400mm focal lengths to optically narrow background viewing angle.",
      "Placing small food or product subjects near sunlit tabletop edges with rooms receding far behind.",
    ],
    practicalExample: {
      scenario: "Isolating an athlete or portrait subject smoothly from messy stadium bleachers or park bushes.",
      recommendedSettings: "Longer focal length (85mm–200mm), wider aperture (f/2.8–f/4), plus 15+ ft behind subject",
      techniqueTip:
        "Even a kit zoom lens at 55mm f/5.6 delivers pleasant background softness when your subject stands 4 feet away and the trees sit 30 feet behind them!",
    },
    whenToAvoid:
      "Documentary street scenes or environmental travel portraits where recognizable location storytelling in the background matters more than featureless creamy blur.",
    visualExample: {
      imageSrc: "/images/photography/Aperture shutter (1)-59.jpg",
      altText: "Side-by-side 24mm, 70mm, 135mm, and 300mm comparison demonstrating focal length compression and background blur magnification.",
      caption:
        "Notice how keeping subject framing size similar while stepping back with longer focal lengths (70mm → 135mm → 300mm) magnifies and melts distant background clutter smoothly.",
    },
    suggestedAiPrompt:
      "If my kit zoom only opens to f/5.6 at 55mm, what three real-world adjustments create better background bokeh without buying a new lens?",
  },
] as const;

export function getAllFocusTechniques(): readonly FocusTechniqueLesson[] {
  return FOCUS_TECHNIQUE_LESSONS;
}

export function getFocusTechniqueBySlug(slug: string): FocusTechniqueLesson | undefined {
  return FOCUS_TECHNIQUE_LESSONS.find((t) => t.slug === slug);
}

export function getAdjacentFocusTechnique(slug: FocusSlug): {
  prev: FocusTechniqueLesson | null;
  next: FocusTechniqueLesson | null;
} {
  const idx = FOCUS_TECHNIQUE_LESSONS.findIndex((t) => t.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? FOCUS_TECHNIQUE_LESSONS[idx - 1] : null,
    next: idx < FOCUS_TECHNIQUE_LESSONS.length - 1 ? FOCUS_TECHNIQUE_LESSONS[idx + 1] : null,
  };
}
