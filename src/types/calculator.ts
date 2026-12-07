export interface CameraSettings {
  /** Lens f-number N (e.g. 1.4, 2.8, 8) */
  aperture: number;
  /** Shutter duration t in seconds (e.g. 1/500 = 0.002, 2 = 2) */
  shutterSpeedSec: number;
  /** ISO sensitivity rating (e.g. 100, 400, 1600) */
  iso: number;
}

export interface IsoOption {
  value: number;
  label: string;
  stopsAboveBase: number;
  sensitivitySummary: string;
  brightnessEffect: string;
  noiseLevel: "Minimal" | "Very Low" | "Low" | "Moderate" | "Noticeable" | "High" | "Very High";
  noiseExplanation: string;
}

export interface ApertureOption {
  value: number;
  label: string;
  openingSize: "Very Wide" | "Wide" | "Moderate-Wide" | "Moderate" | "Sweet Spot" | "Narrow" | "Very Narrow" | "Pinpoint";
  relativeDiameterPct: number;
  brightnessEffect: string;
  depthOfFieldEffect: string;
  backgroundBlurExplanation: string;
  diffractionWarning?: string;
}

export interface ShutterSpeedOption {
  value: number;
  label: string;
  durationDisplay: string;
  category: "High-Speed Freeze" | "Action & Handheld" | "Careful Handheld" | "Motion Blur / Tripod" | "Long Exposure";
  brightnessEffect: string;
  motionBehavior: string;
  handheldGuidance: string;
}

export interface SceneLuminanceMatch {
  scene: string;
  evRangeLabel: string;
  advice: string;
}

export interface ReciprocalEquivalent {
  aperture: number;
  apertureLabel: string;
  shutterSpeedSec: number;
  shutterLabel: string;
  isWithinStandardRange: boolean;
  useCaseLabel: string;
}

export type ExposureDirection = "brighter" | "darker" | "equivalent";

export interface ExposureDifferenceResult {
  totalStops: number;
  apertureStops: number;
  shutterStops: number;
  isoStops: number;
  brightnessMultiplier: number;
  direction: ExposureDirection;
  isNominalEquivalent: boolean;
  summaryText: string;
  contributingFactors: string[];
  disclaimer: string;
}

export interface ExposureExplanation {
  iso: {
    title: string;
    sensitivityDetail: string;
    brightnessDetail: string;
    noiseDetail: string;
  };
  aperture: {
    title: string;
    openingRule: string;
    brightnessDetail: string;
    depthOfFieldDetail: string;
    backgroundBlurDetail: string;
  };
  shutterSpeed: {
    title: string;
    durationDetail: string;
    brightnessDetail: string;
    motionDetail: string;
  };
  evSummary: {
    ev100Meaning: string;
    isoAdjustedMeaning: string;
    sceneMatch: SceneLuminanceMatch;
  };
  comparisonSummary: string;
}
