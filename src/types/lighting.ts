import type { GenreSlug } from "./photography";

export type LightingDirectionId =
  | "front"
  | "side"
  | "split"
  | "rembrandt"
  | "loop"
  | "butterfly"
  | "backlighting"
  | "rim"
  | "top"
  | "underlighting";

export interface LightPropertyItem {
  id: "intensity" | "direction" | "quality" | "color" | "distance" | "falloff";
  title: string;
  simpleExplanation: string;
  whyItMatters: string;
  practicalExample: string;
  commonMistake: string;
  howToImprove: string;
}

export interface LightDirectionDiagramConfig {
  /** Overhead horizontal angle in degrees: 0 = camera axis / front, 90 = subject's right, -90/270 = left, 180 = directly behind */
  lightAngleDeg: number;
  elevationLabel: string;
  softness: "hard" | "soft" | "moderate";
  showReflector?: boolean;
  reflectorAngleDeg?: number;
  secondaryRimAngleDeg?: number;
}

export interface LightDirectionLesson {
  id: LightingDirectionId;
  title: string;
  angleSummary: string;
  definition: string;
  lightingDirection: string;
  visualCharacteristics: string[];
  suitableGenres: string[];
  shootingInstructions: string[];
  commonMistakes: string[];
  diagram: LightDirectionDiagramConfig;
  imageSrc: string;
  imageAlt: string;
  imageCaption: string;
}

export interface NaturalLightLesson {
  id: "golden-hour" | "blue-hour" | "midday-light" | "overcast-lighting" | "window-lighting";
  title: string;
  approxKelvinRange: string;
  characteristics: string[];
  colorAndContrastBehavior: string;
  applications: string[];
  controlTechniques: string[];
  imageSrc: string;
  imageAlt: string;
  imageCaption: string;
}

export interface ArtificialLightItem {
  id: string;
  name: string;
  category: "light-source" | "shaper-modifier";
  whatItIs: string;
  howItWorks: string;
  whenToUse: string;
  advantages: string[];
  limitations: string[];
  suitableScenarios: string[];
}

export interface LightModifierComparison {
  id: "softbox" | "umbrella" | "reflector" | "diffuser" | "grid" | "snoot" | "beauty-dish";
  name: string;
  mainPurpose: string;
  howItChangesLight: string;
  recommendedUsage: string;
  exampleScenarios: string[];
  relativeSizeAndPositionCaveat: string;
  beamSpreadDeg: number;
  softnessRating: number;
  directionalityControl: "Wide Spill" | "Controlled Broad" | "Focused Beam" | "Spot Accent";
}

export type SimulatorDirection = "front" | "side" | "back" | "left" | "right" | "top";
export type SimulatorDistance = "near" | "medium" | "far";
export type SimulatorQuality = "hard" | "soft";
export type SimulatorColorTemp = "warm" | "neutral" | "cool";

export interface LightingSimulatorState {
  direction: SimulatorDirection;
  distance: SimulatorDistance;
  quality: SimulatorQuality;
  intensity: number; // 10 to 100
  colorTemperature: SimulatorColorTemp;
  reflectorEnabled: boolean;
}

export interface LightingSimulatorAnalysis {
  apparentSizeNote: string;
  shadowBehavior: string;
  contrastLevel: "Low Contrast" | "Balanced Contrast" | "Moderate-High Contrast" | "High Dramatic Contrast";
  falloffSpeed: string;
  effectiveSubjectBrightnessPct: number;
  fillLiftPct: number;
  kelvinApproxLabel: string;
  tintHex: string;
  lightingSummary: string;
  recommendedUseCases: string[];
  watchOutTip: string;
}

export interface PortraitLightingSetup {
  id: string;
  group: "one-light" | "multi-light-role";
  title: string;
  lightPlacement: string;
  cameraAndSubjectPlacement: string;
  expectedVisualResult: string;
  recommendedUseCase: string;
  commonMistakes: string[];
  diagram: LightDirectionDiagramConfig;
  imageSrc?: string;
  imageAlt?: string;
}

export interface GenreLightingGuide {
  genreSlug: GenreSlug;
  genreTitle: string;
  phase5Href: string;
  recommendedConditions: string[];
  preferredDirection: string;
  commonLightingChallenges: string[];
  techniquesToOvercome: string[];
  practicalExercise: string;
  sampleImageSrc: string;
  sampleImageAlt: string;
}

export interface KelvinPreset {
  id: string;
  label: string;
  approxKelvin: number;
  wbModeRecommendation: string;
  lightDescription: string;
  cameraEffectNote: string;
}

export interface WhiteBalancePresetGuide {
  id: string;
  modeName: string;
  approxCalibrationKelvin: string;
  intendedLightSource: string;
  visualEffectIfNeutral: string;
  effectIfUsedOnWrongScene: string;
}

export interface FlashConceptLesson {
  id: string;
  title: string;
  badge: string;
  explanation: string;
  howItWorks: string;
  practicalUseCases: string[];
  hardwareAndCompatibilityNote: string;
}

export type LightingQuizCategory =
  | "all"
  | "lighting-fundamentals"
  | "hard-vs-soft"
  | "light-direction"
  | "natural-lighting"
  | "artificial-lighting"
  | "light-modifiers"
  | "portrait-lighting"
  | "color-temperature"
  | "flash-photography";

export interface LightingQuizQuestion {
  id: string;
  category: Exclude<LightingQuizCategory, "all">;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  relatedRoute: string;
  imageSrc?: string;
  imageAlt?: string;
  imageCaption?: string;
}

export interface LightingChallenge {
  id: string;
  number: number;
  title: string;
  objective: string;
  requiredEquipment: string[];
  steps: string[];
  expectedResult: string;
  whatToObserve: string;
  selfAssessmentChecklist: string[];
  aiMentorPrompt: string;
}
