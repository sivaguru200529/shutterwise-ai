import type {
  LightingSimulatorState,
  LightingSimulatorAnalysis,
  SimulatorDirection,
} from "@/types/lighting";

export const DEFAULT_SIMULATOR_STATE: LightingSimulatorState = {
  direction: "side",
  distance: "near",
  quality: "soft",
  intensity: 75,
  colorTemperature: "neutral",
  reflectorEnabled: false,
};

export const SIMULATOR_CONCEPTUAL_DISCLAIMER =
  "Conceptual Educational Simulator: This 2D studio overhead view illustrates lighting angles, shadow softness trends, inverse-square distance falloff, color tint, and reflector fill conceptually—it is not a physically ray-traced 3D lighting engine.";

export function getDirectionDegrees(direction: SimulatorDirection): number {
  switch (direction) {
    case "front":
      return 0;
    case "left":
      return -55;
    case "side":
      return 90;
    case "right":
      return 55;
    case "back":
      return 180;
    case "top":
      return 15; // Overhead offset shown with dedicated overhead badge in SVG
  }
}

export function analyzeLightingSetup(
  state: LightingSimulatorState
): LightingSimulatorAnalysis {
  // Clamp intensity cleanly to 10..100
  const clampedIntensity = Math.min(100, Math.max(10, Math.round(state.intensity)));

  // Inverse-square trend approximation (conceptual)
  const distanceMultiplier =
    state.distance === "near" ? 1.0 : state.distance === "medium" ? 0.68 : 0.42;

  const effectiveSubjectBrightnessPct = Math.min(
    100,
    Math.max(8, Math.round(clampedIntensity * distanceMultiplier))
  );

  // Reflector lifts shadow side meaningfully unless light already hits straight front-on
  const baseFillFromQuality = state.quality === "soft" ? 28 : 12;
  const reflectorLift = state.reflectorEnabled
    ? state.direction === "front"
      ? 12
      : 32
    : 0;
  const fillLiftPct = Math.min(90, baseFillFromQuality + reflectorLift);

  // Apparent size note: Quality + Distance interaction
  let apparentSizeNote: string;
  if (state.quality === "soft" && state.distance === "near") {
    apparentSizeNote =
      "Large diffused source positioned close acts huge relative to the subject, wrapping gently across facial planes with silky shadow gradients.";
  } else if (state.quality === "soft" && state.distance === "medium") {
    apparentSizeNote =
      "Diffused modifier at medium distance keeps shadow transitions pleasant while balancing room light spread and contrast.";
  } else if (state.quality === "soft" && state.distance === "far") {
    apparentSizeNote =
      "Important optical law: moving even a softbox far back shrinks its apparent angular size relative to your subject—making shadows crisper and punchier.";
  } else if (state.quality === "hard" && state.distance === "near") {
    apparentSizeNote =
      "Small bare hard source positioned near produces punchy specular highlights, intense edge contrast, and dramatic rapid falloff toward the background.";
  } else {
    apparentSizeNote =
      "Compact hard source at medium-to-far range resembles bare flash or midday sun, etching crisp razor shadow lines across skin and textures.";
  }

  // Contrast computation balancing direction + quality + reflector
  let contrastScore = 1;
  if (state.quality === "hard") contrastScore += 2;
  if (state.direction === "side" || state.direction === "back" || state.direction === "top") {
    contrastScore += 2;
  } else if (state.direction === "left" || state.direction === "right") {
    contrastScore += 1;
  }
  if (state.distance === "near" && state.direction !== "front") contrastScore += 1;
  if (state.reflectorEnabled) contrastScore -= 2;

  let contrastLevel: LightingSimulatorAnalysis["contrastLevel"];
  if (contrastScore <= 1) {
    contrastLevel = "Low Contrast";
  } else if (contrastScore <= 2) {
    contrastLevel = "Balanced Contrast";
  } else if (contrastScore <= 4) {
    contrastLevel = "Moderate-High Contrast";
  } else {
    contrastLevel = "High Dramatic Contrast";
  }

  // Distance falloff explanation
  const falloffSpeed =
    state.distance === "near"
      ? "Rapid Falloff (Inverse-Square Law): Brightness drops sharply behind the subject, darkening walls rapidly even at identical key exposure."
      : state.distance === "medium"
        ? "Moderate Falloff: Balanced luminance separation between the main subject and background scenery."
        : "Slow Even Falloff: Moving the light farther back keeps foreground and background brightness much closer together.";

  // Color temperature preview metadata
  const colorMap: Record<
    LightingSimulatorState["colorTemperature"],
    { label: string; hex: string }
  > = {
    warm: { label: "~3,200K Golden / Tungsten", hex: "#f59e0b" },
    neutral: { label: "~5,500K Neutral Daylight", hex: "#f8fafc" },
    cool: { label: "~7,500K Cool Shade / Twilight", hex: "#60a5fa" },
  };
  const chosenColor = colorMap[state.colorTemperature];

  // Direction + Reflector Shadow Behavior
  const directionNotes: Record<SimulatorDirection, string> = {
    front:
      "Front-axis placement floods shadows evenly across features—minimizing texture blemishes at the cost of flattened 3D depth.",
    side:
      "90° Side placement divides the subject into clearly lit and shadowed halves, sculpting three-dimensional contours and surface texture.",
    left:
      "45° Camera-Left Key illuminates three-quarters of the subject with natural modeling along the cheek opposite the camera.",
    right:
      "45° Camera-Right Key sculpts dynamic three-quarter facial depth and clean catchlights while allowing controlled opposite-cheek falloff.",
    back:
      "Backlight strikes behind the subject toward the lens—carving glowing hair/shoulder rim edges or dramatic dark silhouettes against the bright backdrop.",
    top:
      "Overhead Top light emphasizes brow bones, noses, and top texture while throwing downward shadows underneath eyes and chins.",
  };

  const shadowEdgeDescription =
    state.quality === "soft" && state.distance !== "far"
      ? "Gradual feathered shadow edges"
      : "Crisp high-definition shadow borders";

  const reflectorNote = state.reflectorEnabled
    ? " Opposite fill reflector redirects bounced light into shaded crevices, recovering detail without overpowering key direction."
    : "";

  const shadowBehavior = `${shadowEdgeDescription}. ${directionNotes[state.direction]}${reflectorNote}`;

  // Tailored use cases & warnings
  const recommendedUseCases: string[] = [];
  if (state.direction === "back") {
    recommendedUseCases.push(
      state.reflectorEnabled
        ? "Golden-hour rim-lit portrait balanced smoothly with front reflector face fill"
        : "High-drama twilight silhouettes and translucent food/leaf backlighting"
    );
  } else if (state.direction === "front") {
    recommendedUseCases.push("Uniform editorial headshots, ID/beauty smoothness, and clean flat-copy geometry");
  } else if (state.direction === "top") {
    recommendedUseCases.push(
      state.quality === "soft"
        ? "Flat-lay overhead product vignettes and soft studio overhead beauty clamshells"
        : "Gritty harsh-noon architectural street shadows"
    );
  } else if (state.quality === "soft") {
    recommendedUseCases.push("Natural window-feel portraits, plated food photography, and newborn/product storytelling");
  } else {
    recommendedUseCases.push("Editorial monochrome character studies, textured athletes, and chiaroscuro drama");
  }

  if (state.distance === "near" && clampedIntensity >= 70) {
    recommendedUseCases.push("Low-key background darkening where the backdrop fades dark relative to a bright hero");
  } else if (state.distance === "far") {
    recommendedUseCases.push("Group portraits or room scenes requiring even front-to-back brightness");
  }

  let watchOutTip =
    "Match your camera's White Balance to the light color only if you want neutral whites—or leave Daylight WB on to preserve intentional Golden/Blue mood.";
  if (state.direction === "top" && !state.reflectorEnabled) {
    watchOutTip =
      "Top lighting without front bounce frequently leaves dark eye sockets ('raccoon shadows'). Enable the Reflector toggle to see how chin-level fill rescues eyes.";
  } else if (state.direction === "back" && !state.reflectorEnabled) {
    watchOutTip =
      "Unfilled backlighting can silhouette faces darkly if the camera meters off the bright sky. Add a front reflector or dial +EV to preserve facial exposure.";
  } else if (clampedIntensity <= 25 && state.distance === "far") {
    watchOutTip =
      "Low output positioned far away drops brightness rapidly (10–25% effective power)—you will likely need wide aperture, slower shutter, or higher ISO.";
  }

  const lightingSummary = `${state.quality === "soft" ? "Soft" : "Hard"} ${state.colorTemperature} ${state.direction} key light at ${state.distance} distance (${effectiveSubjectBrightnessPct}% relative exposure brightness)${state.reflectorEnabled ? " paired with opposite fill reflector." : "."}`;

  return {
    apparentSizeNote,
    shadowBehavior,
    contrastLevel,
    falloffSpeed,
    effectiveSubjectBrightnessPct,
    fillLiftPct,
    kelvinApproxLabel: chosenColor.label,
    tintHex: chosenColor.hex,
    lightingSummary,
    recommendedUseCases,
    watchOutTip,
  };
}
