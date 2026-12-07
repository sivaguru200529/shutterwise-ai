import type { GenreLesson, GenreSlug } from "@/types/photography";

export const PHOTOGRAPHY_GENRE_LESSONS: readonly GenreLesson[] = [
  {
    slug: "portrait-photography",
    title: "Portrait Photography",
    subtitle: "Subject Connection, Light Falloff & Optical Separation",
    definition:
      "Portrait photography focuses on capturing the expression, character, and mood of people (individuals, couples, or environmental subjects) using controlled lighting quality and selective focus.",
    difficulty: "Beginner",
    estimatedMinutes: 8,
    primaryImagePath: "/images/photography/genres/portrait-photography.jpg",
    primaryImageAlt:
      "Golden hour outdoor environmental portrait with warm hair rim light and soft park bokeh.",
    primaryImageCaption:
      "Environmental portrait shot with directional sunset rim light and shallow aperture isolating the subject cleanly against blurred foliage.",
    attributionLabel: "Original Project Asset — ShutterWise AI Asset Pipeline",
    secondarySlideAssetId: "aperture-depth-of-field-comparison",
    keyCharacteristics: [
      "Sharp focus pinned critically on the subject's nearest iris/eye rather than the tip of the nose or clothing.",
      "Controlled depth of field that isolates the person from cluttered or distracting backgrounds.",
      "Flattering directional lighting (often open shade, north-facing window light, or golden-hour backlight) with smooth shadow transitions.",
      "Natural focal length proportions (50mm–135mm) to avoid wide-angle nose/forehead distortion.",
    ],
    environmentSettings: [
      {
        condition: "Outdoor Golden Hour (Backlit / Rim Light)",
        aperture: "f/1.8 – f/2.8",
        shutterSpeed: "1/250s – 1/1000s",
        iso: "ISO 100 – 200",
        whyItDependsOnEnvironment:
          "Bright sky highlights behind a backlit subject require faster shutter speeds at wide apertures; meter for skin tones so the face does not silhouette dark.",
      },
      {
        condition: "Indoor Window Light (Overcast Daylight)",
        aperture: "f/2.0 – f/2.8",
        shutterSpeed: "1/160s – 1/250s",
        iso: "ISO 400 – 1600",
        whyItDependsOnEnvironment:
          "Indoor light can be 6 to 8 stops dimmer than outdoor shade. Maintain at least 1/160s to stop subtle blink or head turns while elevating ISO to match.",
      },
      {
        condition: "Multi-Person Group Portrait Outdoors",
        aperture: "f/4.0 – f/5.6",
        shutterSpeed: "1/250s+",
        iso: "ISO 100 – 400",
        whyItDependsOnEnvironment:
          "If people stand slightly staggered front-to-back, f/1.8 renders back faces blurry; stopping down expands the sharp focus zone across all eyes.",
      },
    ],
    equipmentConsiderations: [
      "50mm f/1.8 or 85mm f/1.8 prime lenses deliver creamy separation without distortion at a comfortable working distance.",
      "Standard zoom lenses (24–70mm or 70–200mm f/2.8) offer rapid framing variety during sessions.",
      "5-in-1 collapsible reflector or sheer diffuser softens harsh noon sun or bounces warm fill into eye shadows.",
    ],
    lightingConsiderations: [
      "Avoid overhead midday sun directly above your subject ('raccoon' eye socket shadows); move under open tree shade facing bright open sky.",
      "Position large window light roughly 45 degrees off-axis to sculpt cheek depth while placing bright catchlights in the eyes.",
      "Use sunset backlight as a warm hair separator, exposing for the shadowed front side of the face.",
    ],
    compositionConsiderations: [
      "Align the dominant eye cleanly on an upper Rule of Thirds intersection rather than leaving excessive dead headroom above the hair.",
      "Check behind the subject's head for distracting poles, tree trunks, or bright hotspots before pressing the shutter.",
      "Leave slight breathing room in the direction your subject is looking or angled.",
    ],
    commonMistakes: [
      {
        mistake: "Shooting every portrait wide open at f/1.4 on closeups or couples.",
        correction:
          "At close distance, f/1.4 creates razor-thin depth of field where one eye sharpens while the back eye blurs. Use f/2.2–f/4 when depth accuracy matters.",
      },
      {
        mistake: "Using a 16mm–24mm wide lens inches from a person's face.",
        correction:
          "Extreme close wide angles exaggerate nose prominence and shrink ears. Step back and zoom to 50mm–85mm for natural facial proportions.",
      },
    ],
    practicalExercise: {
      title: "Window-Light Catchlight Study",
      objective: "Practice eye focus precision and shadow modeling using natural directional light.",
      steps: [
        "Seat a friend or family member near a bright window angled roughly 45 degrees toward their face.",
        "Switch to Aperture Priority (A/Av), set f/2.8 (or widest lens opening), and select Single-Point AF or Eye-AF.",
        "Capture one frame facing directly away from the window, then rotate 45 degrees toward the window until clear catchlights sparkle inside both eyes.",
        "Step down to f/5.6 for a third frame and compare background separation directly on camera playback.",
      ],
      successCriteria:
        "Clear bright catchlight reflections in tack-sharp eyes, clean skin highlights without clipping, and noticeable bokeh contrast between f/2.8 and f/5.6.",
    },
    suggestedAiPrompts: [
      "Why do professional portrait photographers prefer 85mm lenses over 24mm lenses?",
      "What camera settings prevent blurry eyes when taking outdoor portraits of moving children?",
      "How do I avoid harsh shadows during a sunny afternoon portrait session?",
    ],
  },
  {
    slug: "landscape-photography",
    title: "Landscape Photography",
    subtitle: "Expansive Depth, Light Patience & Foregrounds",
    definition:
      "Landscape photography portrays natural terrain—mountains, coastlines, valleys, and skies—prioritizing tonal dynamic range, front-to-back optical sharpness, and atmospheric light.",
    difficulty: "Beginner",
    estimatedMinutes: 8,
    primaryImagePath: "/images/photography/genres/landscape-photography.jpg",
    primaryImageAlt:
      "Sunlit alpine peaks above valley fog beneath soft dawn sky glow with sharp foreground ridges.",
    primaryImageCaption:
      "High-altitude mountain vista balanced for pastel sky highlights and deep shadow ridge texture.",
    attributionLabel: "Unsplash — Bailey Zindel (Unsplash License)",
    secondarySlideAssetId: "depth-of-field-shallow-vs-deep",
    keyCharacteristics: [
      "Extended depth of field resolving foreground rocks cleanly alongside distant mountain peaks.",
      "Base ISO capture (ISO 100) to maximize sensor dynamic range and shadow cleanliness.",
      "Patience for directional Golden Hour or Blue Hour light that skims texture across hills and clouds.",
      "Clear foreground, midground, and background visual layering.",
    ],
    environmentSettings: [
      {
        condition: "Bright Daylight Horizon (Handheld)",
        aperture: "f/8 – f/11",
        shutterSpeed: "1/125s – 1/500s",
        iso: "ISO 100 – 200",
        whyItDependsOnEnvironment:
          "Abundant sunlight permits peak lens sharpness (f/8–f/11 sweet spot) without needing a tripod or high ISO gain.",
      },
      {
        condition: "Dawn / Dusk Low Light on Tripod",
        aperture: "f/8 – f/11",
        shutterSpeed: "1/2s – 15 seconds",
        iso: "ISO 100",
        whyItDependsOnEnvironment:
          "Dim twilight reduces light volume by 6+ stops; anchoring on a tripod allows multi-second shutters while retaining clean Base ISO 100.",
      },
      {
        condition: "Windy Coastal Horizon (No Tripod Available)",
        aperture: "f/8",
        shutterSpeed: "1/125s – 1/250s",
        iso: "ISO 400 – 800",
        whyItDependsOnEnvironment:
          "Raising ISO slightly preserves deep landscape aperture while guaranteeing a shutter fast enough to eliminate wind tremor.",
      },
    ],
    equipmentConsiderations: [
      "Ultra-wide (14–24mm) or versatile standard zoom (24–70mm) lenses handle sweeping valleys and intimate tele-landscapes alike.",
      "Sturdy tripod with a 2-second shutter timer eliminates hand vibration during twilight exposures.",
      "Circular polarizer removes glare off wet foliage/water, while neutral density (ND) filters smooth daylight surf.",
    ],
    lightingConsiderations: [
      "Flat noon overhead sun washes out terrain relief; shoot 30–60 minutes after sunrise or before sunset so shadows sculpt hills three-dimensionally.",
      "Monitor highlights on the histogram closely—recovering slightly underexposed shadows preserves bright cloud colors better than blown skies.",
    ],
    compositionConsiderations: [
      "Anchor the frame with an interesting foreground element (rocks, wildflowers, winding trail) rather than shooting empty sky.",
      "Place the horizon line along the upper third (if emphasizing textured ground) or lower third (if dramatic clouds dominate) — keep horizons strictly level.",
    ],
    commonMistakes: [
      {
        mistake: "Automatically dialing f/22 thinking smaller holes are always sharper.",
        correction:
          "Past f/16, optical diffraction bends light waves and softens micro-detail. Stick to f/8–f/11 and focus about one-third into the scene.",
      },
      {
        mistake: "Centering a flat horizon straight down the middle of every shot.",
        correction:
          "Place horizons on upper or lower third intersections unless intentional water reflections demand symmetrical balance.",
      },
    ],
    practicalExercise: {
      title: "Foreground-to-Horizon Depth Anchoring",
      objective: "Build a three-layer landscape composition while checking focus depth at f/8.",
      steps: [
        "Find an outdoor overlook with visible foreground texture (stones, path, grass) within 5–10 feet and a distant treeline or horizon.",
        "Set aperture to f/8 at Base ISO 100 (stabilize on a tripod, ledge, or keep shutter fast outdoors).",
        "Compose frame #1 standing upright at eye level; compose frame #2 crouched low so foreground elements lead toward the distant view.",
        "Verify horizon level and highlight preservation on playback.",
      ],
      successCriteria:
        "Clear level horizon, distinct foreground-midground-background progression, and edge-to-edge clarity without blown clouds.",
    },
    suggestedAiPrompts: [
      "Where should I place my focus point to keep both foreground rocks and distant mountains sharp?",
      "Why does f/11 look sharper than f/22 on landscape lenses?",
      "Give me a checklist for shooting golden hour mountain landscapes cleanly.",
    ],
  },
  {
    slug: "street-photography",
    title: "Street Photography",
    subtitle: "Decisive Moments, Urban Geometry & Candid Storytelling",
    definition:
      "Street photography captures unposed human moments, everyday city life, shadows, and spontaneous visual juxtapositions unfolding in public spaces.",
    difficulty: "Beginner to Intermediate",
    estimatedMinutes: 8,
    primaryImagePath: "/images/photography/genres/street-photography.jpg",
    primaryImageAlt:
      "Candid late-afternoon urban street photograph showing commuters walking across a crosswalk casting long diagonal shadows across textured asphalt.",
    primaryImageCaption:
      "Sunlit urban crosswalk framed to balance striding commuters against crisp architectural shadows and neighborhood signage.",
    attributionLabel: "Original Project Asset — ShutterWise AI Asset Pipeline",
    keyCharacteristics: [
      "Genuine, unscripted human gestures, body language, or fleeting light interactions.",
      "Fast camera readiness using moderate depth of field so fleeting subjects stay sharp without slow focus hunting.",
      "Intentional use of urban light shafts, puddles, storefront glass, and crosswalk rhythm.",
      "Compact, unobtrusive camera footprint blending naturally into surroundings.",
    ],
    environmentSettings: [
      {
        condition: "Bright Sunlit City Streets & Hard Shadows",
        aperture: "f/5.6 – f/8",
        shutterSpeed: "1/500s – 1/1000s",
        iso: "ISO 100 – 400",
        whyItDependsOnEnvironment:
          "Harsh directional light lets you expose for sunlit highlights while holding deep zone focus and freezing brisk walking strides.",
      },
      {
        condition: "Evening Dusk / Neon Storefront Shade",
        aperture: "f/2.0 – f/2.8",
        shutterSpeed: "1/250s",
        iso: "ISO 1600 – 3200",
        whyItDependsOnEnvironment:
          "Fading city light demands wider apertures and elevated Auto ISO so moving pedestrians do not smear across frames.",
      },
      {
        condition: "Intentional Slow-Shutter Crowd Motion Contrast",
        aperture: "f/8 – f/11",
        shutterSpeed: "1/8s – 1/15s",
        iso: "ISO 100",
        whyItDependsOnEnvironment:
          "When anchoring a static commuter on a curb or bench, slowing shutter turns rushing footsteps around them into expressive blur.",
      },
    ],
    equipmentConsiderations: [
      "Compact 28mm, 35mm, or 50mm prime lenses encourage natural engagement while preserving surrounding architectural context.",
      "Silent electronic shutter or discreet mirrorless bodies help observe candid life unobtrusively.",
      "Pre-focusing via Zone Focusing (setting f/8 at a fixed ~3-meter focus distance) beats slow autofocus in rapid street encounters.",
    ],
    lightingConsiderations: [
      "Late afternoon sunlight slanting between buildings produces high-contrast beams and long repeating pedestrian shadows.",
      "Meter for bright sunlit patches in dramatic high-contrast scenes so highlights stay rich while shadows deepen moodily.",
    ],
    compositionConsiderations: [
      "Wait patiently at strong backgrounds ('fishing' method): pick compelling geometry or sunlit signage first, then wait for a subject to walk into the sweet spot.",
      "Look for visual clean separation between silhouettes and dark backgrounds.",
    ],
    commonMistakes: [
      {
        mistake: "Standing far across the street with a telephoto zoom capturing mostly backs of heads.",
        correction:
          "Switch to a 35mm lens, move respectfully closer, and wait for profile silhouettes or clear gesture moments against clean patches of light.",
      },
      {
        mistake: "Using 1/60s while walking fast yourself.",
        correction:
          "Hold a baseline of 1/250s–1/500s with Auto ISO enabled so footsteps and gestures freeze cleanly.",
      },
    ],
    practicalExercise: {
      title: "The Street 'Fishing' Frame Study",
      objective: "Compose geometry first and wait patiently for human movement to complete the story.",
      steps: [
        "Pick one sunny sidewalk wall, crosswalk stripe, or doorway arch showing clean directional shadows.",
        "Set your lens to ~35mm (or mid-wide zoom), f/5.6 or f/8, shutter 1/500s, Auto ISO.",
        "Plant your feet still for 5 minutes and wait until a pedestrian enters an uncluttered pocket of light with a distinct stride.",
        "Capture 3–5 variations experimenting with cleaner foreground/background separation.",
      ],
      successCriteria:
        "Clear separation between walking subject and background structures, tack-sharp stride without hand shake, and strong shadow or urban geometry.",
    },
    suggestedAiPrompts: [
      "How does zone focusing work in street photography at f/8 on a 35mm lens?",
      "How do I expose high-contrast sunny street shadows without blowing out highlights?",
      "Suggest ethical and practical tips for beginner street photography.",
    ],
  },
  {
    slug: "wildlife-photography",
    title: "Wildlife Photography",
    subtitle: "Telephoto Compression, Fast Shutter Velocity & Patient Observation",
    definition:
      "Wildlife photography documents wild animals and birds in natural habitats, emphasizing high-speed motion freezing, ethical distance, eye-level intimacy, and creamy telephoto background separation.",
    difficulty: "Intermediate",
    estimatedMinutes: 9,
    primaryImagePath: "/images/photography/genres/wildlife-photography.jpg",
    primaryImageAlt:
      "Wild red fox standing alert on snow in golden side light isolated cleanly with telephoto depth of field.",
    primaryImageCaption:
      "Eye-level wildlife capture using directional golden light and telephoto background separation.",
    attributionLabel: "Unsplash — Ray Hennessy (Unsplash License)",
    secondarySlideAssetId: "shutter-motion-freeze-example",
    keyCharacteristics: [
      "Eye-level camera positioning (kneeling or lying low) transforms snapshots into intimate portraits.",
      "High shutter velocities to freeze subtle ear twitches, running paws, or rapid wingbeats.",
      "Long telephoto focal lengths compressing cluttered brush into soft uniform washes.",
      "Continuous predictive autofocus (AF-C) paired with Animal Eye Detection or focused tracking zones.",
    ],
    environmentSettings: [
      {
        condition: "Birds in Flight / Fast Running Animals (Bright Sky)",
        aperture: "f/4 – f/5.6",
        shutterSpeed: "1/2000s – 1/4000s",
        iso: "ISO 400 – 1600",
        whyItDependsOnEnvironment:
          "Wingtips move far faster than perched heads; prioritize 1/2000s+ first and let Auto ISO compensate cleanly.",
      },
      {
        condition: "Perched Birds or Resting Mammals at Dawn (Shade)",
        aperture: "f/2.8 – f/5.6",
        shutterSpeed: "1/250s – 1/500s",
        iso: "ISO 800 – 3200",
        whyItDependsOnEnvironment:
          "Predator activity peaks in dim pre-sunrise light. Dropping shutter to 1/320s on stationary animals lets you preserve cleaner noise headroom.",
      },
      {
        condition: "Large Herd / Environmental Habitat Wide Shot",
        aperture: "f/5.6 – f/8",
        shutterSpeed: "1/500s",
        iso: "ISO 200 – 800",
        whyItDependsOnEnvironment:
          "Expanding aperture slightly sharpens multiple animals alongside surrounding mountain or meadow habitat context.",
      },
    ],
    equipmentConsiderations: [
      "Telephoto zooms (70–300mm, 100–400mm, or 150–600mm) allow ethical non-intrusive framing distance.",
      "Remember the Reciprocal Rule: on a 400mm lens, handholding static subjects needs at least 1/400s–1/500s (or robust optical stabilization).",
      "Fast burst drive mode + high-speed UHS-II SD cards ensure you never buffer out during peak behavior moments.",
    ],
    lightingConsiderations: [
      "Front/side golden hour sunlight brings warmth to fur texture and crisp catchlights in animal eyes.",
      "Look closely at snowy or bright sky backdrops: use +0.7 to +1.3 EV exposure compensation if bright snow tricks the meter into underexposing dark fur.",
    ],
    compositionConsiderations: [
      "Leave space in the frame ahead of where the animal is looking or moving ('lead room').",
      "Drop physically to the animal's eye height—shooting steeply downward flattens scale and makes habitats look messy.",
    ],
    commonMistakes: [
      {
        mistake: "Using 1/125s shutter speed on a 300mm lens because ISO was locked at 100.",
        correction:
          "A noisy sharp shot at ISO 1600 always beats a blurry shot at ISO 100. Enable Auto ISO with a sensible 1/1000s minimum shutter speed for active wildlife.",
      },
      {
        mistake: "Focusing with Single AF (AF-S) as an animal trots toward the lens.",
        correction:
          "Use Continuous AF (AF-C) so focus motors recalculate distance between burst shots.",
      },
    ],
    practicalExercise: {
      title: "Park Bird Eye-Level & AF-C Practice",
      objective: "Practice eye-level angle lowering, AF-C tracking, and shutter control safely on local park birds or squirrels.",
      steps: [
        "Set camera to Continuous Autofocus (AF-C), continuous burst drive, Shutter Priority at 1/1000s, and Auto ISO.",
        "Zoom to your longest comfortable focal length (e.g. 135mm–300mm) while kneeling down closer to eye height of a perched pigeon, duck, or squirrel.",
        "Track focus cleanly onto the animal's eye, then switch shutter to 1/250s while still resting to observe ISO drop automatically.",
      ],
      successCriteria:
        "Tack-sharp eye texture at eye level, smooth background bokeh without messy ground branches behind the head, and clean freeze on movement.",
    },
    suggestedAiPrompts: [
      "What shutter speed and Auto ISO setup should I use for photographing backyard birds on a 300mm f/5.6 lens?",
      "Explain why shooting wildlife at eye level matters so much optically.",
      "Why do my flying bird shots often miss focus even with a fast shutter speed?",
    ],
  },
  {
    slug: "macro-photography",
    title: "Macro Photography",
    subtitle: "Microscopic Magnification, Paper-Thin Focus & Close Working Light",
    definition:
      "Macro photography reveals extreme close-up structures of tiny subjects—insects, petals, water droplets, and micro-textures—typically approaching 1:1 life-size sensor reproduction.",
    difficulty: "Intermediate",
    estimatedMinutes: 9,
    primaryImagePath: "/images/photography/genres/macro-photography.jpg",
    primaryImageAlt:
      "Extreme macro close-up photograph capturing tiny hairs and hexagonal compound eye lenses on an insect.",
    primaryImageCaption:
      "True close-up magnification showing extreme compound-eye micro-texture and narrow plane of sharp focus.",
    attributionLabel: "Unsplash Contributor (photo-1522682964163-1d5d61da4602 • Unsplash License)",
    secondarySlideAssetId: "aperture-shallow-fast-daffodils",
    keyCharacteristics: [
      "Even f/8 or f/11 produces razor-thin millimeter depth of field when focusing inches away from a subject.",
      "Manual focus ring or gentle forward/backward body sway is often more accurate than hunting autofocus.",
      "Diffraction balances depth of field carefully between f/8 and f/13—extreme stops like f/22 trade micro-sharpness away.",
      "Noticeable light loss at high magnification requiring calm shade, reflectors, or diffused flash.",
    ],
    environmentSettings: [
      {
        condition: "Handheld Outdoor Botanical Detail (Gentle Breeze)",
        aperture: "f/5.6 – f/8",
        shutterSpeed: "1/250s – 1/500s",
        iso: "ISO 400 – 1600",
        whyItDependsOnEnvironment:
          "Magnification multiplies both hand sway and wind leaf flutter; faster shutters preserve crisp petal edges even with Auto ISO boosted.",
      },
      {
        condition: "Still Indoor / Tripod Stationary Subject Stack",
        aperture: "f/8 – f/11",
        shutterSpeed: "1/15s – 1/2s",
        iso: "ISO 100",
        whyItDependsOnEnvironment:
          "Eliminating motion on a tripod with a static subject lets you maximize crisp resolution at f/8–f/11 and Base ISO 100.",
      },
      {
        condition: "Flash-Frozen Insect Macro",
        aperture: "f/11",
        shutterSpeed: "1/200s (flash sync)",
        iso: "ISO 100 – 200",
        whyItDependsOnEnvironment:
          "Diffused close flash provides intense clean light in tiny duration bursts, freezing micro motion while letting f/11 keep wings & eyes crisp.",
      },
    ],
    equipmentConsiderations: [
      "True 1:1 Macro prime lenses (60mm, 90mm, or 105mm) focus inches from subjects cleanly without edge distortion; screw-on extension tubes offer a low-cost starter entry.",
      "Focus peaking highlights razor-thin sharp edges cleanly when using Manual Focus on live view.",
      "Small white bounce cards or portable LED panels illuminate shadowed undersides beneath petals.",
    ],
    lightingConsiderations: [
      "Watch your own lens barrel shadow! At close focus distance, getting too near can block ambient sunlight onto the subject.",
      "Bright overcast light or open shade avoids blown specular reflections on shiny insect carapaces and water drops.",
    ],
    compositionConsiderations: [
      "Align your camera sensor plane strictly parallel to flat wing patterns or leaf veins so the full texture fits inside the thin plane of focus.",
      "Keep the background uncluttered at least several feet behind the subject so distracting sticks dissolve into smooth gradients.",
    ],
    commonMistakes: [
      {
        mistake: "Relying on autofocus when focusing 10cm away from swaying petals.",
        correction:
          "Switch to Manual Focus, dial magnification to maximum, and rock gently forward and backward until focus peaking illuminates the exact edge desired.",
      },
      {
        mistake: "Expecting f/2.8 at 1:1 macro to keep an entire bee sharp.",
        correction:
          "At close working distances, f/2.8 has depth measured in sub-millimeters. Stop down to f/8–f/11 for usable depth across compound eyes.",
      },
    ],
    practicalExercise: {
      title: "Parallel Plane Macro Depth Comparison",
      objective: "See physically how focus plane thickness collapses at close distances and opens between f/4 and f/11.",
      steps: [
        "Place a textured coin, leaf vein, or wristwatch flat under bright indirect window light.",
        "Switch to Manual Focus (or close Minimum Focusing Distance) framing as close as your lens allows.",
        "Hold the camera parallel to the surface and shoot frame #1 wide open (f/2.8–f/4), then shoot frame #2 at f/8 or f/11 adjusting ISO or tripod shutter cleanly.",
        "Zoom 100% on playback to see how much wider the sharp band expands at f/8.",
      ],
      successCriteria:
        "Razor-sharp micro-surface texture aligned across the focal plane and clear comparison between shallow f/4 and deeper f/8–f/11 rendering.",
    },
    suggestedAiPrompts: [
      "Why is depth of field so much shallower in macro close-ups than in portraits at the same f-stop?",
      "How do extension tubes work compared to a dedicated macro lens?",
      "Why do photographers bounce light or use a diffuser for insect macro photography?",
    ],
  },
  {
    slug: "architecture-photography",
    title: "Architecture Photography",
    subtitle: "Geometric Precision, Vertical Alignment & Ambient Structural Light",
    definition:
      "Architecture photography showcases buildings, interiors, bridges, and urban design by emphasizing structural symmetry, crisp vertical geometry, material textures, and harmonious natural-to-interior light.",
    difficulty: "Beginner to Intermediate",
    estimatedMinutes: 8,
    primaryImagePath: "/images/photography/genres/architecture-photography.jpg",
    primaryImageAlt:
      "Modern glass museum atrium at blue hour featuring balanced vertical lines, stone plaza leading lines, and warm interior lights reflected in still pools.",
    primaryImageCaption:
      "Blue-hour exterior study combining balanced interior glow against twilight sky with straight vertical alignment.",
    attributionLabel: "Original Project Asset — ShutterWise AI Asset Pipeline",
    secondarySlideAssetId: "focal-length-perspective-compression",
    keyCharacteristics: [
      "Straight, upright vertical building edges avoiding unintentional wide-angle tilting.",
      "Deep front-to-back optical crispness using sweet-spot mid-apertures (f/8–f/11).",
      "Blue Hour balance where warm interior lobby/window lights match deep cobalt evening skies cleanly.",
      "Clean geometric leading lines, symmetry axes, and crisp tonal textures.",
    ],
    environmentSettings: [
      {
        condition: "Sunlit Exterior Detail & Geometric Facades",
        aperture: "f/8 – f/11",
        shutterSpeed: "1/250s – 1/500s",
        iso: "ISO 100",
        whyItDependsOnEnvironment:
          "Bright daylight grants tack-sharp architectural edges handheld at peak lens resolution and Base ISO 100.",
      },
      {
        condition: "Blue Hour Building + Glowing Interior Balance (Tripod)",
        aperture: "f/8 – f/11",
        shutterSpeed: "1s – 8 seconds",
        iso: "ISO 100",
        whyItDependsOnEnvironment:
          "Long tripod shutter balances interior architectural lamps seamlessly with twilight sky before pitch-black darkness arrives.",
      },
      {
        condition: "Dim Public Museum Atrium (Handheld)",
        aperture: "f/4 – f/5.6",
        shutterSpeed: "1/60s – 1/125s (with stabilization)",
        iso: "ISO 800 – 1600",
        whyItDependsOnEnvironment:
          "Many buildings prohibit tripods indoors; optical stabilization + wide focal lengths allow crisp handheld interiors at balanced ISO.",
      },
    ],
    equipmentConsiderations: [
      "Wide-angle lenses (14–24mm or 16–35mm) fit soaring facades cleanly in tight streets; standard 24–70mm prevents edge stretching.",
      "Turn on your camera's built-in electronic level (virtual horizon) to eliminate tilted building columns.",
      "Tripod + 2s delay locks razor sharpness during twilight long exposures.",
    ],
    lightingConsiderations: [
      "Blue Hour (~20–35 minutes after sunset) provides glowing interior illumination without clipping harsh black-vs-white contrast.",
      "Check sun direction: grazing morning/late afternoon side light casts relief shadows across brick and concrete textures.",
    ],
    compositionConsiderations: [
      "Keep the camera sensor strictly perpendicular to the ground whenever possible rather than tilting steeply up from close by (which causes walls to lean inward dramatically).",
      "Step further back or move slightly higher across the street to retain natural parallel vertical edges.",
    ],
    commonMistakes: [
      {
        mistake: "Shooting wide-angle close up and tilting steeply upward so skyscrapers lean diagonally like pyramids.",
        correction:
          "Step back across the street, zoom slightly in, hold the sensor level horizontally using Grid + Virtual Level, and crop excess ground later if needed.",
      },
      {
        mistake: "Shooting modern glass buildings in pitch dark night.",
        correction:
          "Arrive during Blue Hour twilight when sky retains deep sapphire color instead of empty black void.",
      },
    ],
    practicalExercise: {
      title: "Level Verticals Architectural Study",
      objective: "Eliminate unintentional leaning verticals by holding the camera level at a slight distance.",
      steps: [
        "Stand in front of a crisp geometric doorway, colonnade, or multi-story building exterior.",
        "Enable the viewfinder 3x3 Grid and Virtual Horizon Level, setting Aperture Priority to f/8 at ISO 100.",
        "Shoot frame #1 close by tilted upward, then step backward across the walkway holding the camera strictly level for frame #2.",
        "Compare the parallel vertical alignment between both photos directly.",
      ],
      successCriteria:
        "Frame #2 exhibits clean parallel structural lines without skewed inward-leaning columns, crisp architectural detail at f/8.",
    },
    suggestedAiPrompts: [
      "Why do vertical building walls lean inward when I tilt a wide-angle lens upward?",
      "When is the best time of day to photograph illuminated modern architecture?",
      "What camera settings keep indoor museum geometry sharp without using a tripod?",
    ],
  },
  {
    slug: "sports-photography",
    title: "Sports Photography",
    subtitle: "High-Speed Shutter Freeze, Predictive Tracking & Peak Action Timing",
    definition:
      "Sports photography captures peak athletic intensity and decisive motion—freezing airborne leaps, sprints, and split-second balls while isolating athletes against clean stadium backdrops.",
    difficulty: "Intermediate",
    estimatedMinutes: 8,
    primaryImagePath: "/images/photography/genres/sports-photography.jpg",
    primaryImageAlt:
      "Track sprinter frozen tack-sharp mid-stride in late afternoon stadium sun with dirt kickup and clean crowd bokeh.",
    primaryImageCaption:
      "Peak-action sprint captured at high shutter speed with wide telephoto aperture compressing distant stadium stands.",
    attributionLabel: "Original Project Asset — ShutterWise AI Asset Pipeline",
    secondarySlideAssetId: "shutter-motion-freeze-example",
    keyCharacteristics: [
      "Ultra-fast shutter speeds (1/1000s–1/2000s+) arresting limbs, airborne dust, and sports equipment cleanly.",
      "Continuous predictive autofocus (AF-C / AI Servo) tracking rapid changes in subject distance.",
      "Wide telephoto apertures isolating individual athletes from cluttered bleachers and banners.",
      "Anticipating peak action moments (jump apex, ball impact, stride extension).",
    ],
    environmentSettings: [
      {
        condition: "Outdoor Sunny Track / Field Sports",
        aperture: "f/2.8 – f/4",
        shutterSpeed: "1/2000s – 1/4000s",
        iso: "ISO 200 – 800",
        whyItDependsOnEnvironment:
          "Bright daylight gives massive shutter headroom—use 1/2000s+ so sprint spikes and splashes render crystal clear.",
      },
      {
        condition: "Floodlit Night Stadium / Indoor Gymnasium",
        aperture: "f/2.8",
        shutterSpeed: "1/1000s",
        iso: "ISO 3200 – 6400",
        whyItDependsOnEnvironment:
          "Indoor arenas look bright to eyes yet expose ~7 stops dimmer than sun; lock widest lens aperture and let ISO climb rather than risking motion smear.",
      },
      {
        condition: "Intentional Panning Motion Blur (Cycling / Racing)",
        aperture: "f/5.6 – f/8",
        shutterSpeed: "1/30s – 1/60s",
        iso: "ISO 100 – 200",
        whyItDependsOnEnvironment:
          "Tracking the athlete steadily horizontally during a 1/40s exposure blurs the background dynamically while keeping torso crisp.",
      },
    ],
    equipmentConsiderations: [
      "70–200mm f/2.8 or 100–400mm zooms balance rapid sideline reach with generous low-light aperture.",
      "Use high-speed continuous burst shooting + Back-Button Focus or fast Zone/Tracking AF.",
      "A sturdy monopod relieves shoulder strain on heavy telephoto glass during long matches.",
    ],
    lightingConsiderations: [
      "Position yourself with stadium sunlight at your back or side to light athletes' faces cleanly inside helmets/visors.",
      "Beware pulsing arena LED/metal-halide lighting indoors: turn on Anti-Flicker Shooting if your camera supports it.",
    ],
    compositionConsiderations: [
      "Shoot lower (kneeling on the sideline) to elevate athletes monumentally against clean crowd bokeh.",
      "Leave active motion space ahead of the sprinter or ball flight path.",
    ],
    commonMistakes: [
      {
        mistake: "Using 1/250s shutter speed thinking it is fast enough for sprinting sports.",
        correction:
          "1/250s leaves rapidly swinging hands, feet, and balls noticeably blurred. Raise baseline to at least 1/1000s for outdoor or field action.",
      },
      {
        mistake: "Triggering the shutter only AFTER you see the goal or jump peak happen.",
        correction:
          "Human reaction takes ~200ms. Watch body windup clues and fire short controlled bursts entering peak action.",
      },
    ],
    practicalExercise: {
      title: "Peak Stride Action Freeze vs. Panning Comparison",
      objective: "Compare clean 1/2000s action freeze directly against directional slow panning.",
      steps: [
        "Set Continuous AF (AF-C) + Zone AF + Continuous Burst near an active cyclist, jogger, or skateboarder moving sideways past you.",
        "Capture burst #1 at 1/2000s (or 1/1000s), wide open aperture, Auto ISO to freeze every limb completely sharp.",
        "Switch Shutter Speed to 1/40s, raise f-number if sunny so it does not overexpose, and swing your torso smoothly at identical angular speed while firing a burst.",
      ],
      successCriteria:
        "Clear 1/2000s sharp mid-stride freeze alongside one intentional panned frame displaying speed streaks across the backdrop.",
    },
    suggestedAiPrompts: [
      "What minimum shutter speed freezes sprinting soccer and track athletes cleanly?",
      "Why do indoor gym sports photos turn out noisy or yellow, and how should I dial exposure?",
      "Explain how panning photography works mathematically and physically.",
    ],
  },
  {
    slug: "food-photography",
    title: "Food Photography",
    subtitle: "Directional Soft Light, Appetizing Texture & Hero Angles",
    definition:
      "Food photography styles dishes, ingredients, and dining environments to highlight freshness, steam texture, glaze reflections, and inviting color contrast.",
    difficulty: "Beginner",
    estimatedMinutes: 7,
    primaryImagePath: "/images/photography/genres/food-photography.jpg",
    primaryImageAlt:
      "Gourmet pan-roasted salmon with cherry tomatoes, asparagus, charred lemon, and natural window side light plated on dark slate.",
    primaryImageCaption:
      "45-degree dining perspective shaped with diffused side window light, crisp skin texture, and natural soft shadow falloff.",
    attributionLabel: "Original Project Asset — ShutterWise AI Asset Pipeline",
    keyCharacteristics: [
      "Soft directional side lighting or backlighting (never harsh direct frontal flash) revealing glazed moisture and food relief.",
      "Deliberate shooting angles tailored to food geometry: 45° hero diner angle vs. 90° flat-lay overhead.",
      "Tactile surface storytelling with matte slate, warm wood, fresh herb accents, and uncluttered napkins.",
      "Calibrated White Balance ensuring creamy foods stay crisp and vibrant without ugly yellow/green casts.",
    ],
    environmentSettings: [
      {
        condition: "Natural Window Daylight at Home or Bright Cafe",
        aperture: "f/2.8 – f/4",
        shutterSpeed: "1/125s – 1/200s",
        iso: "ISO 100 – 400",
        whyItDependsOnEnvironment:
          "Window side light preserves smooth directional shadow depth; f/2.8 isolates the hero bite cleanly without blurring the entire dish.",
      },
      {
        condition: "Overhead Flat-Lay Multi-Plate Table Composition",
        aperture: "f/5.6 – f/8",
        shutterSpeed: "1/125s+",
        iso: "ISO 400 – 800",
        whyItDependsOnEnvironment:
          "Overhead flat-lays need plates, cutlery, and scattered herbs crisp together cleanly across the whole table frame.",
      },
      {
        condition: "Moody Candlelit Restaurant Table (Handheld)",
        aperture: "f/2.0 – f/2.8",
        shutterSpeed: "1/60s – 1/100s",
        iso: "ISO 1600 – 3200",
        whyItDependsOnEnvironment:
          "Dim artificial restaurant bulbs require wide aperture + custom White Balance (or RAW capture) + steady elbows on the table.",
      },
    ],
    equipmentConsiderations: [
      "50mm f/1.8, 35mm macro, or 85mm prime lenses provide pleasing compressed perspectives without making plates bulge outward.",
      "Small white foam board placed opposite a window acts as an effortless fill bounce card to lift deep shadows.",
      "Overhead C-stand or smartphone/camera tripod stabilizes crisp steam shots or stacked ingredient frames.",
    ],
    lightingConsiderations: [
      "Turn OFF harsh ceiling yellow kitchen bulbs when shooting by a daylight window so mixed color casts don't ruin crust and salad tones!",
      "Place the window strictly to the side (90°) or slightly behind (side-backlit) to make broth oils, herb veins, and citrus shine appetizingly.",
    ],
    compositionConsiderations: [
      "Match angle to dish architecture: tall stacked burgers/cakes shine from eye level or 45°, while pizzas and full spreads shine from 90° flat-lay.",
      "Follow odd-number garnish groupings (e.g., 3 thyme sprigs or tomatoes) and keep distracting shiny logos off glassware.",
    ],
    commonMistakes: [
      {
        mistake: "Firing built-in pop-up camera flash straight onto greasy sauces.",
        correction:
          "Direct flash produces flat ugly reflections. Turn off flash, move table next to a shaded window, and bounce fill light from the opposite side with white paper.",
      },
      {
        mistake: "Shooting food with f/1.4 so only one single sesame seed is in focus while the dish dissolves.",
        correction:
          "Stop down slightly to f/2.8–f/4.5 for 45° hero plates so the main hero portion remains recognizable and appetizing.",
      },
    ],
    practicalExercise: {
      title: "Side-Window Bounce Card Transformation",
      objective: "Eliminate harsh restaurant color casts and use passive daylight shaping for delicious texture.",
      steps: [
        "Set a freshly plated dish or cup of coffee on a textured wood or matte surface next to an indirect daylight window.",
        "Switch overhead kitchen lights completely OFF to keep White Balance pure.",
        "Take shot #1 using 45° side window light alone (observe shadows on the far side of the plate).",
        "Prop a plain white sheet of paper or foam board just out of frame opposite the window for shot #2 and compare shadow detail lift.",
      ],
      successCriteria:
        "Crisp surface texture illuminated smoothly from side-window direction, zero mixed-light yellow color cast, and balanced shadow fill from bounce card.",
    },
    suggestedAiPrompts: [
      "Why does side-backlighting make plated food look more appetizing than front lighting?",
      "What White Balance and aperture should I use when photographing food indoors by a window?",
      "Explain when to shoot a 45-degree food angle versus a 90-degree flat lay.",
    ],
  },
] as const;

export function getAllGenreLessons(): readonly GenreLesson[] {
  return PHOTOGRAPHY_GENRE_LESSONS;
}

export function getGenreLessonBySlug(slug: string): GenreLesson | undefined {
  return PHOTOGRAPHY_GENRE_LESSONS.find((g) => g.slug === slug);
}

export function getAdjacentGenres(slug: GenreSlug): {
  prev: GenreLesson | null;
  next: GenreLesson | null;
} {
  const idx = PHOTOGRAPHY_GENRE_LESSONS.findIndex((g) => g.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? PHOTOGRAPHY_GENRE_LESSONS[idx - 1] : null,
    next: idx < PHOTOGRAPHY_GENRE_LESSONS.length - 1 ? PHOTOGRAPHY_GENRE_LESSONS[idx + 1] : null,
  };
}
