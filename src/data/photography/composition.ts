import type { CompositionLesson, CompositionSlug } from "@/types/photography";

export const PHOTOGRAPHY_COMPOSITION_LESSONS: readonly CompositionLesson[] = [
  {
    slug: "rule-of-thirds",
    title: "Rule of Thirds",
    subtitle: "Natural Asymmetric Placement & Breathing Room",
    conceptExplanation:
      "The Rule of Thirds divides the frame with two horizontal lines and two vertical lines, creating nine equal rectangles and four intersection power points. Instead of locking every subject dead center, placing key elements—especially a portrait's eyes or a landscape's horizon—along those lines or intersections creates immediate visual flow.",
    whyItWorks:
      "Human eyes scan rectangular images asymmetrically before settling on a resting zone. Off-center placement gives the subject visual momentum and open 'looking space' (lead room) into the rest of the frame, preventing static mugshot stiffness.",
    whenToUse: [
      "Environmental portraits where background context matters as much as expression.",
      "Wildlife and street photos where the subject is moving or gazing toward one side of the frame.",
      "Landscapes divided between textured foreground land (lower two-thirds) and calm sky (upper third), or dramatic sky clouds (upper two-thirds) with a low horizon.",
    ],
    commonMistakes: [
      {
        mistake: "Putting the subject on the side edge closest to where they look, cutting off their gaze.",
        correction:
          "Place the subject on the opposite vertical third so there is open space in front of their eyes or direction of travel.",
      },
      {
        mistake: "Treating the grid rigidly even when symmetry clearly dominates the scene.",
        correction:
          "Use centered balance whenever reflections, tunnels, or paired architectural wings demand exact mirror equilibrium.",
      },
    ],
    visualExample: {
      imageSrc: "/images/photography/genres/portrait-photography.jpg",
      altText:
        "Golden hour outdoor portrait demonstrating the Rule of Thirds with the subject positioned cleanly on the right vertical third.",
      caption:
        "Notice how placing the subject's eyes near the right vertical third opens up warm park bokeh across the left two-thirds for natural depth and visual balance.",
      overlayGuide: "rule-of-thirds",
      overlayExplanation:
        "Amber grid lines mark the 3x3 Rule of Thirds guide—observe the subject's eyes aligned closely with the upper-right power intersection.",
    },
    practicalAssignment: {
      title: "Switch-Thirds Comparison Shoot",
      instructions: [
        "Enable the 3x3 Rule of Thirds grid overlay in your camera EVF or smartphone camera settings.",
        "Photograph one stationary person or statue dead center, then shoot two more frames aligned on the left and right third intersections without zooming.",
        "Keep more space in the direction the subject faces or points, then compare visual energy side by side.",
      ],
      deliverable:
        "A 2-frame before/after comparison showing tighter centered framing vs. balanced Rule-of-Thirds negative space.",
    },
    suggestedAiPrompts: [
      "When should I deliberately break the Rule of Thirds in favor of dead-center framing?",
      "How should I decide whether to put the horizon on the upper third line or lower third line?",
      "Why does giving 'lead room' in front of a moving subject improve Rule of Thirds compositions?",
    ],
  },
  {
    slug: "leading-lines",
    title: "Leading Lines",
    subtitle: "Guiding Viewer Attention Straight to the Focal Point",
    conceptExplanation:
      "Leading lines are real-world linear elements—roads, paver joints, railings, shorelines, tree shadows, or hallways—that draw the viewer's eye cleanly from the edges or foreground deep into the main subject or vanishing point.",
    whyItWorks:
      "Diagonal and converging lines exploit perspective depth cues, pulling a viewer physically through a flat two-dimensional frame. Instead of letting attention wander off the border, converging geometry acts like visual arrows pointing toward the story center.",
    whenToUse: [
      "Architectural walkways, bridges, staircases, and corridors that funnel straight toward a hero subject or lit entrance.",
      "Rivers, boardwalks, or winding trails leading the eye toward distant sunlit mountain peaks.",
      "Street scenes with long morning or late-afternoon shadows pointing toward isolated pedestrians.",
    ],
    commonMistakes: [
      {
        mistake: "Allowing bright lines to lead the viewer's gaze straight out of the side border toward empty space.",
        correction:
          "Re-position your shooting angle so strong lines either converge toward your main subject or curve gently back into the scene.",
      },
      {
        mistake: "Shooting at high eye level where ground lines look weak and steep.",
        correction:
          "Lower the camera closer to waist or knee height so foreground lines begin right near the bottom corners with maximum sweep.",
      },
    ],
    visualExample: {
      imageSrc: "/images/photography/genres/architecture-photography.jpg",
      altText:
        "Stone walkway pavers converging from both bottom corners straight toward a warm glowing glass museum entrance.",
      caption:
        "The grey granite walkway grooves converge cleanly from both foreground edges directly toward the illuminated glass lobby.",
      overlayGuide: "leading-lines",
      overlayExplanation:
        "Dashed amber rays trace how foreground diagonal geometry funnels attention straight into the warm glowing centerpiece.",
    },
    practicalAssignment: {
      title: "Corner-to-Subject Geometry Hunt",
      instructions: [
        "Locate a sidewalk, staircase railing, curb, or shadowed hallway in bright side light.",
        "Crouch slightly and align a continuous foreground line to enter near either bottom corner of your viewfinder.",
        "Wait for a cyclist, pedestrian, or light pool to reach the end of the line before pressing the shutter.",
      ],
      deliverable:
        "One photograph where foreground lines enter near the lower corners and terminate directly at a clear point of interest.",
    },
    suggestedAiPrompts: [
      "How does focal length (24mm wide-angle vs 85mm telephoto) change how strong leading lines appear?",
      "What are curved 'S-curve' leading lines and why do landscape photographers look for them?",
      "How can shadows act as leading lines on a sunny street?",
    ],
  },
  {
    slug: "symmetry-and-patterns",
    title: "Symmetry and Patterns",
    subtitle: "Harmonic Mirroring, Geometric Repetition & Visual Rhythm",
    conceptExplanation:
      "Symmetry aligns matching elements across a central axis (vertical, horizontal, or radial), while patterns rely on repeating colors, textures, shapes, or structural intervals across the frame to create calm order or rhythmic fascination.",
    whyItWorks:
      "The human brain rapidly recognizes structural repetition and mirror symmetry as intentional design, producing a calm, meditative, or striking graphic impact—and making any subtle break in the pattern stand out dramatically.",
    whenToUse: [
      "Calm lake reflections or reflecting pools where water mirrors sky and architecture across a centered horizon.",
      "Insect eyes, flower petals, stained glass windows, spiral staircases, or clean minimalist facades.",
      "Tight telephoto abstracts that compress repeating balconies, bamboo stalks, or tiled roofs into dense rhythm.",
    ],
    commonMistakes: [
      {
        mistake: "Being almost—but not quite—centered when shooting a symmetrical structure.",
        correction:
          "Turn on camera spirit level + center grid crosshair; shift left or right by inches until verticals and center lines align truthfully.",
      },
      {
        mistake: "Wide-angle lens tilt warping upright parallel lines inward near the edges.",
        correction:
          "Hold the sensor completely parallel (level pitch) to the subject or step back slightly and zoom to 35–50mm.",
      },
    ],
    visualExample: {
      imageSrc: "/images/photography/genres/macro-photography.jpg",
      altText:
        "Close-up symmetrical portrait of a yellowjacket showing matched compound eyes and repeating hexagonal micro-patterns.",
      caption:
        "Head-on bilateral symmetry anchors both compound eyes equidistant from the center line while thousands of tiny hexagonal facets form an intricate micro-pattern.",
      overlayGuide: "symmetry",
      overlayExplanation:
        "Blue vertical axis highlights bilateral left/right symmetry across antennae, markings, and textured compound eyes.",
    },
    practicalAssignment: {
      title: "Find Symmetry & Break the Pattern",
      instructions: [
        "Shoot frame #1 strictly centered on a symmetrical doorway, reflecting puddle, tile mosaic, or leafy fern so left and right halves balance cleanly.",
        "Shoot frame #2 focusing on a repeating pattern (bricks, bike racks, flower heads, window panes) where ONE distinct color or object breaks the rhythm.",
      ],
      deliverable:
        "One pure bilateral symmetry study plus one repeating-pattern shot featuring a deliberate focal disruption.",
    },
    suggestedAiPrompts: [
      "Why does shooting 'almost centered' weaken a symmetrical architectural photograph?",
      "How do water reflections work best for horizontal symmetry, and what aperture keeps both reflections sharp?",
      "What does 'breaking the pattern' mean in street and macro composition?",
    ],
  },
  {
    slug: "framing",
    title: "Natural Framing",
    subtitle: "Frames Within the Frame for Depth & Focus Concentration",
    conceptExplanation:
      "Framing uses surrounding environmental elements—doorways, archways, tree branches, window mullions, tunnels, or shadowy foreground silhouettes—to build an interior border around your main subject inside the photograph itself.",
    whyItWorks:
      "An internal frame darkens or organizes peripheral edges, blocking busy distractions while signaling to the viewer where the true scene sits. It simultaneously introduces foreground depth layers that turn flat corridors or vistas into inviting windows.",
    whenToUse: [
      "Photographing illuminated galleries, courtyards, or street corners seen through doors, archways, or cafe windows.",
      "Tucking overhanging autumn branches or cave rock lips gently around the top corners of a bright landscape.",
      "Candid documentary shots looking through doorways or between onlookers' shoulders toward an expressive face.",
    ],
    commonMistakes: [
      {
        mistake: "Blowing out the bright distant subject inside the doorway because the camera metered off the dark indoor tunnel.",
        correction:
          "Point exposure metering toward the brighter interior subject (or dial -1 to -1.7 EV compensation) so highlights keep rich detail while the surrounding doorway drops naturally into frame tone.",
      },
      {
        mistake: "Placing messy, distracting bright elements in the surrounding frame that overpower the subject.",
        correction:
          "Choose simple, darker, or softly blurred framing elements (f/2.8–f/5.6) so your eye flies cleanly straight into the sharp interior target.",
      },
    ],
    visualExample: {
      imageSrc: "/images/photography/genres/architecture-photography.jpg",
      altText:
        "Illuminated doorway and structural glass mullions creating nested rectangular frames around the interior museum artwork.",
      caption:
        "Multiple nested architectural frames: the blue twilight sky + tall structural mullions enclose the bright yellow entrance doorway, which in turn boxes the centered interior painting.",
      overlayGuide: "none",
      overlayExplanation:
        "No synthetic grid needed—observe the outer structural steel mullions and the warm central glass doorway boxing the distant artwork.",
    },
    practicalAssignment: {
      title: "Portal Frame Study",
      instructions: [
        "Find an open doorway, gazebo arch, stairwell window, or dense overhanging tree branch.",
        "Meter carefully for the brightly lit zone BEYOND the opening so your target is never overexposed white.",
        "Frame the dark edges slightly softer around your sharp central subject.",
      ],
      deliverable:
        "One environmental photograph using a real physical opening as an internal compositional border.",
    },
    suggestedAiPrompts: [
      "How should I meter exposure when shooting through a dark archway toward a sunlit courtyard?",
      "When should an internal frame stay razor sharp at f/11 versus softly blurred at f/2.8?",
      "Give me five everyday indoor places to find subtle frames without traveling.",
    ],
  },
  {
    slug: "negative-space",
    title: "Negative Space",
    subtitle: "Purposeful Emptiness That Elevates Your Subject",
    conceptExplanation:
      "Negative space refers to the calm, uncluttered open areas—smooth sky, quiet water, creamy bokeh, bare concrete walls, or snow—that surround your positive subject. Rather than 'empty wasted canvas', negative space acts as visual silence.",
    whyItWorks:
      "Cramming every pixel with competing detail exhausts the eye and weakens subject impact. Giving a subject generous room to breathe creates scale, emotion (solitude, serenity, speed), and unmistakable clarity about what matters in the photo.",
    whenToUse: [
      "Minimalist wildlife, aviation, or coastal minimalism where smooth sky or blurred background isolates clean silhouette lines.",
      "Commercial and editorial images that need tranquil visual space (or room for headline typography).",
      "Dense crowded scenes where stepping toward a high or low angle replaces noisy street clutter with plain wall or pavement.",
    ],
    commonMistakes: [
      {
        mistake: "Filling negative space with distracting poles, bright twigs, or clipped street signs.",
        correction:
          "Scan the whole perimeter inside your EVF—step a few inches left/right or open the aperture to f/2.8–f/4 so empty zones stay truly quiet and tonal.",
      },
      {
        mistake: "Making negative space muddy or completely featureless without any light gradient or texture.",
        correction:
          "Look for soft color gradients, subtle mist, or buttery lens bokeh that retain atmospheric mood without busy detail.",
      },
    ],
    visualExample: {
      imageSrc: "/images/photography/genres/wildlife-photography.jpg",
      altText:
        "Golden red fox standing cleanly separated against abundant smooth slate-blue background bokeh.",
      caption:
        "Although the background fills nearly half the canvas with soft twilight blue tones, that tranquil negative space makes the golden fox's fur and sharp eyes command every glance.",
      overlayGuide: "none",
      overlayExplanation:
        "Smooth out-of-focus slate-blue backdrop isolates the warm amber fur immediately with zero distracting clutter.",
    },
    practicalAssignment: {
      title: "70% Quiet Canvas Challenge",
      instructions: [
        "Find one small distinct subject (bird, coffee mug, single street lamp, cyclist, or leaf).",
        "Move low or pivot behind clean sky, shaded water, or a smooth monochromatic wall until 65–75% of the frame is clean visual rest.",
        "Anchor the sharp subject cleanly near one Rule-of-Thirds corner.",
      ],
      deliverable:
        "One minimalist photograph where clean negative space occupies more than two-thirds of the canvas.",
    },
    suggestedAiPrompts: [
      "What is the difference between effective negative space and a boring empty snapshot?",
      "How does shooting from a low upward angle help eliminate background clutter in messy cities?",
      "Why do narrow zoom telephoto lenses create much cleaner negative space behind subjects?",
    ],
  },
  {
    slug: "golden-ratio",
    title: "Golden Ratio & Phi Grid",
    subtitle: "Organic Harmonic Proportions Beyond Equal Thirds",
    conceptExplanation:
      "Derived from the 1 : 1.618 Fibonacci ratio, the Phi Grid compresses the two vertical and two horizontal lines slightly closer toward the center (roughly 38% : 24% : 38% instead of 33% : 33% : 33%), forming a natural visual flow toward tighter central balance.",
    whyItWorks:
      "Because Phi Grid intersections lie closer together than Rule of Thirds lines, landscapes and organic curves feel balanced cleanly between asymmetrical energy and serene centrality—matching proportions widespread in nature, mountains, spirals, and coastlines.",
    whenToUse: [
      "Sweeping panoramic landscapes, ridgelines, and seascapes where horizontal bands need delicate proportion rather than blocky thirds.",
      "Botanical macro curves, seashells, winding mountain roads, and architectural spiral staircases.",
      "Editorial scenes where pushing a subject quite as far toward the edge as a classic 1/3 line feels slightly cramped.",
    ],
    commonMistakes: [
      {
        mistake: "Overthinking exact Fibonacci spiral math in the field and missing fleeting light moments.",
        correction:
          "Use the simple 38/24/38 Phi Grid guide mentally: anchor your key landmark slightly inward from the classic 1/3 mark while letting open curves sweep smoothly through the remaining area.",
      },
      {
        mistake: "Confusing Golden Ratio with placing everything rigidly in the very center strip.",
        correction:
          "Keep strong sweeping visual weight across the wider outer 38% zones (such as foreground rocks or sweeping dawn clouds) to counterbalance the anchor peak.",
      },
    ],
    visualExample: {
      imageSrc: "/images/photography/genres/landscape-photography.jpg",
      altText:
        "Sunlit alpine peak aligned along an upper-left Phi intersection sweeping across clouds toward the warm orange sunrise horizon.",
      caption:
        "Notice how the jagged sunlit alpine peak anchors inside the upper-left Phi intersection while the glowing sunrise horizon sweeps gracefully across the right cloud valley.",
      overlayGuide: "golden-ratio",
      overlayExplanation:
        "38.2% / 23.6% / 38.2% Phi Grid shows tighter central harmony connecting the main jagged peak, valley clouds, and right sunrise slope.",
    },
    practicalAssignment: {
      title: "Phi Horizon & Spiral Arc Test",
      instructions: [
        "Switch your in-camera or smartphone grid overlay to Golden Ratio (Phi Grid) or use mental 38% proportions.",
        "Frame a sweeping natural shape (curving stream, hillside slope, or arched stem) so the focal anchor meets the tighter inner band.",
      ],
      deliverable:
        "One nature or architectural photograph composed with tighter Phi Grid balance.",
    },
    suggestedAiPrompts: [
      "How does the Phi Grid (38/24/38) feel visually different from the standard Rule of Thirds (33/33/33)?",
      "Where does a Fibonacci spiral actually help when photographing flowers or staircases?",
      "Is Golden Ratio mostly a post-crop refinement tool or an in-camera framing habit?",
    ],
  },
  {
    slug: "foreground-and-background",
    title: "Foreground, Midground & Background Layering",
    subtitle: "Turning Flat 2D Pixels into Three-Dimensional Depth",
    conceptExplanation:
      "Depth layering composes distinct anchors across three visual distance planes: a close foreground anchor near the lens, a primary midground hero story, and a softly receding background that sets atmospheric scale and mood.",
    whyItWorks:
      "Photography compresses three real-world dimensions onto a flat screen. Placing crisp textured details close to the front lens element establishes viewer physical presence ('being there'), while overlapping receding layers convey true miles of distance.",
    whenToUse: [
      "Wide-angle landscapes using colorful wildflowers, boulders, ice fissures, or driftwood just 1–3 feet from the lens in front of distant mountains.",
      "Food and product storytelling combining sharp midground main dishes with subtle foreground props (herbs, utensils) and blurred background drinkware.",
      "Documentary street journalism connecting an expressive foreground gesture with complementary background signage or crowds.",
    ],
    commonMistakes: [
      {
        mistake: "Shooting flat upright scenery from eye level with zero foreground interest across the bottom third.",
        correction:
          "Drop lower and step closer to an interesting texture (slate slab, wet rocks, herb sprigs, puddle reflection) while tilting carefully toward your distant midground hero.",
      },
      {
        mistake: "Allowing foreground rocks and background mountains to merge awkwardly at an aperture too wide (f/2.8) when full crispness was wanted.",
        correction:
          "Stop down to f/8–f/11 and focus roughly one-third into the scene (hyperfocal zone) on wide lenses to keep both near rocks and distant ridges crisp.",
      },
    ],
    visualExample: {
      imageSrc: "/images/photography/genres/food-photography.jpg",
      altText:
        "Three-plane culinary composition moving from crisp salt pinch bowl in the foreground to sharp seared salmon midground and soft blurred wine glass background.",
      caption:
        "Textured flaky sea salt + fresh thyme twigs in the bottom-left anchor the viewer up close, guiding attention to the sharp seared salmon plate before softening gracefully into background stemware.",
      overlayGuide: "none",
      overlayExplanation:
        "Three optical planes work together cleanly: sharp foreground pinch salt -> hero seared salmon midground -> dreamy blurred wine glass & window light.",
    },
    practicalAssignment: {
      title: "Near-Mid-Far Three-Layer Frame",
      instructions: [
        "Pick one clear subject (a mug, fountain, parked bicycle, or trail vista) to sit cleanly in your midground.",
        "Place your camera low enough to include an authentic textural anchor within arm's reach in the bottom foreground.",
        "Test two apertures: f/2.8 (separating layers via blur) and f/11 (connecting layers with crisp shared depth).",
      ],
      deliverable:
        "Two contrasting 3-layer images demonstrating shallow foreground-isolation vs. deep near-to-far sharpness.",
    },
    suggestedAiPrompts: [
      "What is hyperfocal distance and how does it help keep foreground rocks AND distant mountains sharp?",
      "When should foreground elements be softly blurred versus tack sharp?",
      "Why does dropping camera height by two feet make wide-angle foreground compositions stronger?",
    ],
  },
  {
    slug: "visual-balance",
    title: "Visual Balance & Tension",
    subtitle: "Equalizing Light, Color, Size & Motion Weight Across the Frame",
    conceptExplanation:
      "Visual balance arranges unequal elements—a small bright highlight against a huge dark shadow, or a leaping athlete against quiet open negative space—so neither side of the photograph feels accidentally toppled over or awkwardly cropped.",
    whyItWorks:
      "Every element carries psychological 'visual weight': bright tones, warm saturated reds/ambers, razor-sharp eyes, and human faces pull far heavier attention than large muted gray areas. Harmonizing opposing weights makes dynamic off-center compositions feel completely inevitable.",
    whenToUse: [
      "Action and sports photography balancing an outstretched running stride against trailing motion dust and open forward landing space.",
      "Editorial stills balancing one vibrant small hero subject on one side with larger quiet textures or secondary props across the diagonal.",
      "Night street photography balancing a glowing warm shop window on one third with subtle dark silhouette figures on the opposite edge.",
    ],
    commonMistakes: [
      {
        mistake: "Stacking the subject, brightest light, AND saturated color all into one side corner, leaving the other half dead empty weight.",
        correction:
          "Re-frame or add a subtle secondary counterpoint—like a soft background highlight, trailing shadow, or diagonally placed object—on the opposite quadrant.",
      },
      {
        mistake: "Clipping an outstretched elbow, shoe, or shadow right at the frame border in action shots.",
        correction:
          "Pull back slightly (or zoom slightly wider) so dynamic limbs and cast shadows carry comfortable breathing space from the border.",
      },
    ],
    visualExample: {
      imageSrc: "/images/photography/genres/sports-photography.jpg",
      altText:
        "Sprinter airborne mid-stride with trailing leg and flying track grit balancing the raised forward arm and open track ahead.",
      caption:
        "Dynamic asymmetric equilibrium: the trailing outstretched leg and airborne grit on the lower-left counterbalance the runner's concentrated gaze and open forward sprint space on the right.",
      overlayGuide: "none",
      overlayExplanation:
        "Observe diagonal counterweight from lower-left sprint push-off through upper-center head and lead knee toward open forward track room.",
    },
    practicalAssignment: {
      title: "Asymmetric Weight Equilibrium Shoot",
      instructions: [
        "Arrange two objects on a table (one vivid or bright foreground object and one larger muted background element) or photograph a cyclist riding away from a bright shopfront.",
        "Experiment shifting the smaller intense element closer to an edge while the larger muted area balances across the opposite diagonal.",
      ],
      deliverable:
        "One asymmetrically composed shot where opposing colors, tones, or forms hold stable visual balance.",
    },
    suggestedAiPrompts: [
      "What gives an object more 'visual weight' in a black-and-white photograph compared to color?",
      "How does diagonal placement create energetic balance compared to flat horizontal symmetry?",
      "Look at how bright highlights attract attention: how should I handle distractingly bright objects near the edge of a photo?",
    ],
  },
] as const;

export function getAllCompositionLessons(): readonly CompositionLesson[] {
  return PHOTOGRAPHY_COMPOSITION_LESSONS;
}

export function getCompositionLessonBySlug(slug: string): CompositionLesson | undefined {
  return PHOTOGRAPHY_COMPOSITION_LESSONS.find((lesson) => lesson.slug === slug);
}

export function getAdjacentComposition(slug: CompositionSlug): {
  prev: CompositionLesson | null;
  next: CompositionLesson | null;
} {
  const idx = PHOTOGRAPHY_COMPOSITION_LESSONS.findIndex((c) => c.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? PHOTOGRAPHY_COMPOSITION_LESSONS[idx - 1] : null,
    next:
      idx < PHOTOGRAPHY_COMPOSITION_LESSONS.length - 1
        ? PHOTOGRAPHY_COMPOSITION_LESSONS[idx + 1]
        : null,
  };
}
