export type TopicSlug =
  | "iso"
  | "aperture"
  | "shutter-speed"
  | "exposure-triangle"
  | "lighting-fundamentals"
  | "photography-troubleshooting";

export type DifficultyLevel = "Beginner" | "Beginner to Intermediate" | "Intermediate";

export interface PracticalExample {
  title: string;
  setting: string;
  scenario: string;
  explanation: string;
  badge?: string;
}

export interface ScenarioSetting {
  scenario: string;
  iso: string;
  aperture: string;
  shutterSpeed: string;
  whyItWorks: string;
  adjustments: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  /** Optional Phase 5 image path for visual identification questions */
  imageSrc?: string;
  imageAlt?: string;
  imageCaption?: string;
  /** Optional classification for multi-category interactive quizzes */
  category?: "genre" | "composition" | "focus" | "optics";
  /** Optional source lesson identifier */
  relatedSlug?: string;
}

export interface TroubleshootingItem {
  id: string;
  title: string;
  symptom: string;
  possibleCauses: string[];
  howToIdentify: string;
  stepByStepSolution: string[];
  recommendedAdjustments: {
    iso?: string;
    aperture?: string;
    shutterSpeed?: string;
    technique?: string;
  };
  practicalExample: string;
  aiPrompt: string;
}

export interface TopicModule {
  slug: TopicSlug;
  title: string;
  subtitle: string;
  tagline: string;
  description: string;
  difficulty: DifficultyLevel;
  estimatedMinutes: number;
  iconName: string;
  keyPrinciples: string[];
  contentSections: {
    title: string;
    content: string;
    highlightBox?: {
      title: string;
      text: string;
      type?: "info" | "tip" | "warning";
    };
  }[];
  practicalExamples?: PracticalExample[];
  scenarios?: ScenarioSetting[];
  troubleshootingItems?: TroubleshootingItem[];
  commonMistakes: {
    mistake: string;
    correction: string;
  }[];
  quizQuestions: QuizQuestion[];
  suggestedAiPrompts: string[];
}

// === PHASE 5 CURRICULUM CONTRACTS ===

export type GenreSlug =
  | "portrait-photography"
  | "landscape-photography"
  | "street-photography"
  | "wildlife-photography"
  | "macro-photography"
  | "architecture-photography"
  | "sports-photography"
  | "food-photography";

export interface EnvironmentSettingBaseline {
  condition: string;
  aperture: string;
  shutterSpeed: string;
  iso: string;
  whyItDependsOnEnvironment: string;
}

export interface GenreLesson {
  slug: GenreSlug;
  title: string;
  subtitle: string;
  definition: string;
  difficulty: DifficultyLevel;
  estimatedMinutes: number;
  primaryImagePath: string;
  primaryImageAlt: string;
  primaryImageCaption: string;
  attributionLabel: string;
  secondarySlideAssetId?: string;
  keyCharacteristics: string[];
  environmentSettings: EnvironmentSettingBaseline[];
  equipmentConsiderations: string[];
  lightingConsiderations: string[];
  compositionConsiderations: string[];
  commonMistakes: {
    mistake: string;
    correction: string;
  }[];
  practicalExercise: {
    title: string;
    objective: string;
    steps: string[];
    successCriteria: string;
  };
  suggestedAiPrompts: string[];
}

export type CompositionSlug =
  | "rule-of-thirds"
  | "leading-lines"
  | "symmetry-and-patterns"
  | "framing"
  | "negative-space"
  | "golden-ratio"
  | "foreground-and-background"
  | "visual-balance";

export type CompositionOverlayType =
  | "rule-of-thirds"
  | "golden-ratio"
  | "leading-lines"
  | "symmetry"
  | "none";

export interface CompositionLesson {
  slug: CompositionSlug;
  title: string;
  subtitle: string;
  conceptExplanation: string;
  whyItWorks: string;
  whenToUse: string[];
  commonMistakes: {
    mistake: string;
    correction: string;
  }[];
  visualExample: {
    imageSrc: string;
    altText: string;
    caption: string;
    overlayGuide: CompositionOverlayType;
    overlayExplanation: string;
  };
  practicalAssignment: {
    title: string;
    instructions: string[];
    deliverable: string;
  };
  suggestedAiPrompts: string[];
}

export type FocusSlug =
  | "single-autofocus"
  | "continuous-autofocus"
  | "manual-focus"
  | "focus-points-and-area"
  | "subject-tracking"
  | "depth-of-field-control"
  | "background-separation";

export interface FocusTechniqueLesson {
  slug: FocusSlug;
  title: string;
  cameraModeBadge: string;
  summary: string;
  howItWorks: string;
  idealUseCases: string[];
  practicalExample: {
    scenario: string;
    recommendedSettings: string;
    techniqueTip: string;
  };
  whenToAvoid: string;
  visualExample?: {
    imageSrc: string;
    altText: string;
    caption: string;
  };
  suggestedAiPrompt: string;
}

export interface QuizScoreRecord {
  quizId: string;
  title: string;
  score: number;
  total: number;
  percentage: number;
  completedAt: number;
  attempts?: number;
}
