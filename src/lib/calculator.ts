import type {
  ApertureOption,
  CameraSettings,
  ExposureDifferenceResult,
  ExposureDirection,
  ExposureExplanation,
  IsoOption,
  ReciprocalEquivalent,
  SceneLuminanceMatch,
  ShutterSpeedOption,
} from "../types/calculator";

/**
 * Standard full-stop ISO sensitivity sequence (ISO 100 through ISO 6400).
 */
export const ISO_OPTIONS: readonly IsoOption[] = [
  {
    value: 100,
    label: "ISO 100",
    stopsAboveBase: 0,
    sensitivitySummary: "Base native sensor sensitivity with unamplified signal.",
    brightnessEffect: "Baseline (0 stops amplification). Requires abundant ambient light, wide apertures, or longer shutter times.",
    noiseLevel: "Minimal",
    noiseExplanation: "Highest signal-to-noise ratio, richest color fidelity, and cleanest shadow detail.",
  },
  {
    value: 200,
    label: "ISO 200",
    stopsAboveBase: 1,
    sensitivitySummary: "Doubles signal amplification (+1 stop) relative to ISO 100.",
    brightnessEffect: "+1.0 stop brighter than ISO 100 at identical aperture and shutter speed.",
    noiseLevel: "Very Low",
    noiseExplanation: "Nearly indistinguishable from base ISO 100 with negligible luminance grain.",
  },
  {
    value: 400,
    label: "ISO 400",
    stopsAboveBase: 2,
    sensitivitySummary: "4x amplification (+2 stops) ideal for overcast outdoor or shaded action.",
    brightnessEffect: "+2.0 stops brighter than ISO 100, allowing 4x faster shutter speeds in the same light.",
    noiseLevel: "Low",
    noiseExplanation: "Subtle fine grain may appear only inside deep underexposed shadows when zoomed in.",
  },
  {
    value: 800,
    label: "ISO 800",
    stopsAboveBase: 3,
    sensitivitySummary: "8x amplification (+3 stops) for twilight, indoor window light, and fast wildlife.",
    brightnessEffect: "+3.0 stops brighter than ISO 100.",
    noiseLevel: "Moderate",
    noiseExplanation: "Visible texture in uniform midtones and shadows, though typically clean at standard print/screen sizes.",
  },
  {
    value: 1600,
    label: "ISO 1600",
    stopsAboveBase: 4,
    sensitivitySummary: "16x amplification (+4 stops) for dim interiors, evening streets, and indoor events.",
    brightnessEffect: "+4.0 stops brighter than ISO 100.",
    noiseLevel: "Noticeable",
    noiseExplanation: "Luminance grain becomes apparent across smooth gradients; avoid lifting shadows aggressively in editing.",
  },
  {
    value: 3200,
    label: "ISO 3200",
    stopsAboveBase: 5,
    sensitivitySummary: "32x amplification (+5 stops) for low-light handheld photography or astro tracking.",
    brightnessEffect: "+5.0 stops brighter than ISO 100.",
    noiseLevel: "High",
    noiseExplanation: "Noticeable luminance and color (chroma) speckling along with reduced dynamic range.",
  },
  {
    value: 6400,
    label: "ISO 6400",
    stopsAboveBase: 6,
    sensitivitySummary: "64x amplification (+6 stops) reserved for extreme darkness when shutter speed cannot drop further.",
    brightnessEffect: "+6.0 stops brighter than ISO 100.",
    noiseLevel: "Very High",
    noiseExplanation: "Heavy digital noise, softened fine textures, and compressed tonal headroom; noisy sharp photo beats motion-blurred low ISO.",
  },
] as const;

/**
 * Standard full-stop f-number aperture scale (f/1.4 through f/22).
 */
export const APERTURE_OPTIONS: readonly ApertureOption[] = [
  {
    value: 1.4,
    label: "f/1.4",
    openingSize: "Very Wide",
    relativeDiameterPct: 100,
    brightnessEffect: "Maximum physical light gathering (+8 stops more light than f/22). Ideal for dark rooms and starry skies.",
    depthOfFieldEffect: "Razor-thin depth of field (only millimeters in focus at close range).",
    backgroundBlurExplanation: "Produces dramatic creamy bokeh that melts background distractions completely away.",
  },
  {
    value: 2,
    label: "f/2",
    openingSize: "Wide",
    relativeDiameterPct: 71,
    brightnessEffect: "Admits 1/2 the light of f/1.4 (-1 stop), still extremely bright for ambient low-light portraits.",
    depthOfFieldEffect: "Very shallow depth of field for strong subject separation.",
    backgroundBlurExplanation: "Soft, blurred background while giving slightly more focusing forgiveness than f/1.4.",
  },
  {
    value: 2.8,
    label: "f/2.8",
    openingSize: "Wide",
    relativeDiameterPct: 50,
    brightnessEffect: "Fast pro-zoom maximum aperture (-2 stops relative to f/1.4).",
    depthOfFieldEffect: "Shallow depth of field; enough zone to keep both a portrait subject's eyes and ears crisp.",
    backgroundBlurExplanation: "Pleasing background separation while maintaining recognizable environmental context.",
  },
  {
    value: 4,
    label: "f/4",
    openingSize: "Moderate-Wide",
    relativeDiameterPct: 35,
    brightnessEffect: "Admits half the light of f/2.8 (-1 stop). Balanced light transmission for daylight and travel.",
    depthOfFieldEffect: "Moderate depth of field suited for couples, environmental portraits, and everyday street scenes.",
    backgroundBlurExplanation: "Gentle background softening without losing key environmental clues.",
  },
  {
    value: 5.6,
    label: "f/5.6",
    openingSize: "Moderate",
    relativeDiameterPct: 25,
    brightnessEffect: "Admits half the light of f/4 (-1 stop). Common starting aperture on standard zoom lenses.",
    depthOfFieldEffect: "Medium depth of field capable of keeping small groups across multiple rows in focus.",
    backgroundBlurExplanation: "Objects close behind the subject stay fairly discernible; distant backdrops soften mildly.",
  },
  {
    value: 8,
    label: "f/8",
    openingSize: "Sweet Spot",
    relativeDiameterPct: 18,
    brightnessEffect: "Admits 1/4 the light of f/4 (-2 stops). Frequently requires bright sun or slower shutter speeds.",
    depthOfFieldEffect: "Deep depth of field—optical 'sweet spot' where most lenses reach peak corner-to-corner sharpness.",
    backgroundBlurExplanation: "Foreground and midground details hold clear structure; minimal optical bokeh.",
  },
  {
    value: 11,
    label: "f/11",
    openingSize: "Narrow",
    relativeDiameterPct: 13,
    brightnessEffect: "Low light transmission (-6 stops from f/1.4). Best for bright outdoors or tripod-mounted landscapes.",
    depthOfFieldEffect: "Extensive front-to-back depth of field keeping near rocks and distant peaks crisp together.",
    backgroundBlurExplanation: "Very little background blur; scene geometry stays rendered from foreground to infinity.",
  },
  {
    value: 16,
    label: "f/16",
    openingSize: "Very Narrow",
    relativeDiameterPct: 9,
    brightnessEffect: "Restricts light to -7 stops vs f/1.4. Classic 'Sunny 16' bright noon outdoor setting.",
    depthOfFieldEffect: "Near-total landscape depth of field.",
    backgroundBlurExplanation: "Sharp background rendering with point light sources beginning to show starburst blades.",
    diffractionWarning: "Minor light diffraction slightly softens micro-contrast on high-megapixel sensors.",
  },
  {
    value: 22,
    label: "f/22",
    openingSize: "Pinpoint",
    relativeDiameterPct: 6,
    brightnessEffect: "Minimum standard opening (-8 stops vs f/1.4). Forces very slow shutter speeds or high ISO.",
    depthOfFieldEffect: "Maximum geometric depth of field.",
    backgroundBlurExplanation: "Everything sits inside the focal zone, though tiny dust spots on the sensor become visible.",
    diffractionWarning: "Noticeable diffraction softens fine detail across the entire image—prefer f/8–f/11 unless ultra-slow shutter is needed.",
  },
] as const;

/**
 * Standard shutter speed progression from 1/8000s down to 30 seconds.
 */
export const SHUTTER_SPEED_OPTIONS: readonly ShutterSpeedOption[] = [
  {
    value: 1 / 8000,
    label: "1/8000s",
    durationDisplay: "0.000125 seconds",
    category: "High-Speed Freeze",
    brightnessEffect: "Extreme darkness protection—sensor exposed for a microscopic sliver of time.",
    motionBehavior: "Freezes hummingbirds, splashing droplets, and race cars razor-sharp.",
    handheldGuidance: "Zero camera shake risk; lets you shoot f/1.4 wide open in direct noon sun.",
  },
  {
    value: 1 / 4000,
    label: "1/4000s",
    durationDisplay: "0.00025 seconds",
    category: "High-Speed Freeze",
    brightnessEffect: "2x brighter than 1/8000s (+1 stop).",
    motionBehavior: "Freezes birds in flight and sudden athletic impact cleanly.",
    handheldGuidance: "Completely immune to hand tremor.",
  },
  {
    value: 1 / 2000,
    label: "1/2000s",
    durationDisplay: "0.0005 seconds",
    category: "High-Speed Freeze",
    brightnessEffect: "+1 stop brighter than 1/4000s.",
    motionBehavior: "Freezes leaping animals, cyclists, and sunlit spray droplets.",
    handheldGuidance: "Completely sharp handheld across nearly any telephoto focal length.",
  },
  {
    value: 1 / 1000,
    label: "1/1000s",
    durationDisplay: "0.001 seconds",
    category: "High-Speed Freeze",
    brightnessEffect: "+1 stop brighter than 1/2000s.",
    motionBehavior: "Standard action-sports baseline that arrests sprinting athletes and pets.",
    handheldGuidance: "Safe handheld even with 300mm–400mm telephoto lenses.",
  },
  {
    value: 1 / 500,
    label: "1/500s",
    durationDisplay: "0.002 seconds",
    category: "Action & Handheld",
    brightnessEffect: "+1 stop brighter than 1/1000s.",
    motionBehavior: "Stops brisk jogging, playing kids, and candid street movement.",
    handheldGuidance: "Reliable handheld across standard and medium telephoto lenses.",
  },
  {
    value: 1 / 250,
    label: "1/250s",
    durationDisplay: "0.004 seconds",
    category: "Action & Handheld",
    brightnessEffect: "+1 stop brighter than 1/500s.",
    motionBehavior: "Crisp portraits and casual walking subjects with almost no motion smear.",
    handheldGuidance: "Recommended baseline for sharp portraits on 50mm–135mm lenses.",
  },
  {
    value: 1 / 125,
    label: "1/125s",
    durationDisplay: "0.008 seconds",
    category: "Action & Handheld",
    brightnessEffect: "~+1 stop brighter than 1/250s.",
    motionBehavior: "Captures posed subjects sharply; fast hand gestures may show slight motion.",
    handheldGuidance: "Steady handheld for normal lenses (24mm–85mm).",
  },
  {
    value: 1 / 60,
    label: "1/60s",
    durationDisplay: "0.0167 seconds",
    category: "Careful Handheld",
    brightnessEffect: "~+1 stop brighter than 1/125s.",
    motionBehavior: "Walking passersby exhibit soft motion trail; still subjects remain sharp.",
    handheldGuidance: "Common minimum handheld speed without optical image stabilization on 35mm–50mm glass.",
  },
  {
    value: 1 / 30,
    label: "1/30s",
    durationDisplay: "0.0333 seconds",
    category: "Careful Handheld",
    brightnessEffect: "+1 stop brighter than 1/60s.",
    motionBehavior: "Moving people, windblown leaves, and shifting hands noticeably blur.",
    handheldGuidance: "Caution: high risk of hand shake unless braced or using optical stabilization with a wide lens.",
  },
  {
    value: 1 / 15,
    label: "1/15s",
    durationDisplay: "0.0667 seconds",
    category: "Motion Blur / Tripod",
    brightnessEffect: "+1 stop brighter than 1/30s.",
    motionBehavior: "Produces intentional directional blur for panning shots and flowing foliage.",
    handheldGuidance: "Use a tripod or monopod unless actively practicing stabilized slow panning.",
  },
  {
    value: 1 / 8,
    label: "1/8s",
    durationDisplay: "0.125 seconds",
    category: "Motion Blur / Tripod",
    brightnessEffect: "~+1 stop brighter than 1/15s.",
    motionBehavior: "Turns moving bicycles and footsteps into soft fluid streaks.",
    handheldGuidance: "Tripod strongly advised to keep static buildings crisp.",
  },
  {
    value: 1 / 4,
    label: "1/4s",
    durationDisplay: "0.25 seconds",
    category: "Motion Blur / Tripod",
    brightnessEffect: "+1 stop brighter than 1/8s.",
    motionBehavior: "Smooths rushing streams and gentle surf into visible streaks.",
    handheldGuidance: "Requires a sturdy tripod or flat surface.",
  },
  {
    value: 1 / 2,
    label: "1/2s",
    durationDisplay: "0.5 seconds",
    category: "Motion Blur / Tripod",
    brightnessEffect: "+1 stop brighter than 1/4s.",
    motionBehavior: "Creates silky waterfall textures and ghosting silhouettes.",
    handheldGuidance: "Tripod mandatory; use a 2-second shutter delay to eliminate finger vibration.",
  },
  {
    value: 1,
    label: "1 second",
    durationDisplay: "1.0 second",
    category: "Long Exposure",
    brightnessEffect: "+1 stop brighter than 1/2s.",
    motionBehavior: "Turns ripples into misty glass while static rocks stay razor-sharp.",
    handheldGuidance: "Tripod mandatory.",
  },
  {
    value: 2,
    label: "2 seconds",
    durationDisplay: "2.0 seconds",
    category: "Long Exposure",
    brightnessEffect: "+1 stop brighter than 1 second.",
    motionBehavior: "Renders flowing cascades and slow crowd motion smoothly blurred.",
    handheldGuidance: "Tripod mandatory + self-timer or remote shutter release.",
  },
  {
    value: 4,
    label: "4 seconds",
    durationDisplay: "4.0 seconds",
    category: "Long Exposure",
    brightnessEffect: "+1 stop brighter than 2 seconds.",
    motionBehavior: "Captures sweeping evening traffic light trails and partial ghostly figures.",
    handheldGuidance: "Tripod mandatory in dim twilight or with ND filters.",
  },
  {
    value: 8,
    label: "8 seconds",
    durationDisplay: "8.0 seconds",
    category: "Long Exposure",
    brightnessEffect: "+1 stop brighter than 4 seconds.",
    motionBehavior: "Draws continuous vehicle light ribbons across city intersections.",
    handheldGuidance: "Tripod mandatory; check highlights carefully for streetlamp clipping.",
  },
  {
    value: 15,
    label: "15 seconds",
    durationDisplay: "15.0 seconds",
    category: "Long Exposure",
    brightnessEffect: "~+1 stop brighter than 8 seconds.",
    motionBehavior: "Softens moving clouds across twilight water and reveals faint star fields on wide lenses.",
    handheldGuidance: "Tripod mandatory; enable Long Exposure Noise Reduction or shoot RAW at base ISO.",
  },
  {
    value: 30,
    label: "30 seconds",
    durationDisplay: "30.0 seconds",
    category: "Long Exposure",
    brightnessEffect: "+1 stop brighter than 15 seconds (240,000x more exposure duration than 1/8000s).",
    motionBehavior: "Maximum standard built-in shutter timer for night skies, Milky Way vistas, and still water smoothing.",
    handheldGuidance: "Tripod mandatory on solid wind-free ground.",
  },
] as const;

export const DEFAULT_CALCULATOR_SETTINGS: CameraSettings = {
  aperture: 2.8,
  shutterSpeedSec: 1 / 500,
  iso: 100,
};

export const EXPOSURE_COMPARISON_DISCLAIMER =
  "Simplified exposure comparison assuming constant scene illumination, uniform lens T-stop transmission, and unchanged capture conditions.";

/**
 * Validates that aperture, shutter duration, and ISO are strictly positive finite numbers.
 * Throws a descriptive Error on invalid inputs, zero, or negative shutter durations.
 */
export function validateCameraSettings(settings: CameraSettings): void {
  if (!settings || typeof settings !== "object") {
    throw new Error("Invalid camera settings object.");
  }
  if (!Number.isFinite(settings.aperture) || settings.aperture <= 0) {
    throw new Error("Invalid aperture: f-number (N) must be a positive finite number.");
  }
  if (!Number.isFinite(settings.shutterSpeedSec) || settings.shutterSpeedSec <= 0) {
    throw new Error("Invalid shutter speed: shutter duration (t) must be a positive finite number.");
  }
  if (!Number.isFinite(settings.iso) || settings.iso <= 0) {
    throw new Error("Invalid ISO: ISO sensitivity must be a positive finite number.");
  }
}

/**
 * Computes EV100 (optical camera exposure at ISO 100) using:
 *   EV100 = log2(N^2 / t)
 * where N is the aperture f-number and t is shutter duration in seconds.
 */
export function calculateEV100(aperture: number, shutterDurationSec: number): number {
  if (!Number.isFinite(aperture) || aperture <= 0) {
    throw new Error("Invalid aperture: f-number must be greater than zero.");
  }
  if (!Number.isFinite(shutterDurationSec) || shutterDurationSec <= 0) {
    throw new Error("Invalid shutter duration: duration in seconds must be greater than zero.");
  }
  return Math.log2((aperture * aperture) / shutterDurationSec);
}

/**
 * Computes ISO-adjusted Exposure Value using:
 *   EV = EV100 - log2(ISO / 100)
 */
export function calculateISOAdjustedEV(ev100: number, iso: number): number {
  if (!Number.isFinite(ev100)) {
    throw new Error("Invalid EV100 value: expected a finite number.");
  }
  if (!Number.isFinite(iso) || iso <= 0) {
    throw new Error("Invalid ISO sensitivity: ISO must be greater than zero.");
  }
  return ev100 - Math.log2(iso / 100);
}

/**
 * Computes exposure stop difference comparing `current` (setting 2) against `reference` (setting 1):
 *   stops = log2((t2 / t1) * (N1 / N2)^2 * (ISO2 / ISO1))
 * Positive result => current exposure is brighter than reference.
 * Negative result => current exposure is darker than reference.
 */
export function calculateStopDifference(
  reference: CameraSettings,
  current: CameraSettings
): number {
  validateCameraSettings(reference);
  validateCameraSettings(current);

  const timeRatio = current.shutterSpeedSec / reference.shutterSpeedSec;
  const apertureRatioSq = Math.pow(reference.aperture / current.aperture, 2);
  const isoRatio = current.iso / reference.iso;

  return Math.log2(timeRatio * apertureRatioSq * isoRatio);
}

/**
 * Compares `current` camera settings against an optional `reference` baseline safely.
 * Returns null if `reference` is null or undefined so missing references never throw at runtime.
 */
export function calculateExposureDifference(
  reference: CameraSettings | null | undefined,
  current: CameraSettings
): ExposureDifferenceResult | null {
  validateCameraSettings(current);
  if (!reference) {
    return null;
  }
  validateCameraSettings(reference);

  const apertureStops = Math.log2(Math.pow(reference.aperture / current.aperture, 2));
  const shutterStops = Math.log2(current.shutterSpeedSec / reference.shutterSpeedSec);
  const isoStops = Math.log2(current.iso / reference.iso);
  const totalStops = calculateStopDifference(reference, current);

  const absStops = Math.abs(totalStops);
  const isStrictEquivalent = absStops < 0.05;
  const isNominalEquivalent = absStops <= 0.15;

  let direction: ExposureDirection;
  if (isStrictEquivalent) {
    direction = "equivalent";
  } else {
    direction = totalStops > 0 ? "brighter" : "darker";
  }

  const brightnessMultiplier = Math.pow(2, totalStops);
  const roundedTotal = Math.round(totalStops * 100) / 100;

  let summaryText: string;
  if (isStrictEquivalent) {
    summaryText =
      reference.aperture === current.aperture &&
      reference.shutterSpeedSec === current.shutterSpeedSec &&
      reference.iso === current.iso
        ? "Current settings match your saved reference baseline (0.00 stops difference)."
        : `Equivalent exposure (${formatSignedStops(roundedTotal)} stops) via balanced reciprocal settings.`;
  } else if (isNominalEquivalent) {
    summaryText = `Effectively equivalent exposure (${formatSignedStops(roundedTotal)} stops due to standard camera stop rounding).`;
  } else if (totalStops > 0) {
    summaryText = `${formatSignedStops(roundedTotal)} stops brighter (${brightnessMultiplier.toFixed(2)}x relative exposure light) than reference.`;
  } else {
    summaryText = `${formatSignedStops(roundedTotal)} stops darker (${brightnessMultiplier.toFixed(2)}x relative exposure light) than reference.`;
  }

  const contributingFactors: string[] = [];
  if (Math.abs(apertureStops) >= 0.05) {
    contributingFactors.push(
      `Aperture shift (${formatApertureLabel(reference.aperture)} → ${formatApertureLabel(current.aperture)}): ${formatSignedStops(apertureStops)} stops`
    );
  }
  if (Math.abs(shutterStops) >= 0.05) {
    contributingFactors.push(
      `Shutter speed shift (${formatShutterLabel(reference.shutterSpeedSec)} → ${formatShutterLabel(current.shutterSpeedSec)}): ${formatSignedStops(shutterStops)} stops`
    );
  }
  if (Math.abs(isoStops) >= 0.05) {
    contributingFactors.push(
      `ISO gain shift (ISO ${reference.iso} → ISO ${current.iso}): ${formatSignedStops(isoStops)} stops`
    );
  }
  if (contributingFactors.length === 0) {
    contributingFactors.push("No exposure parameter adjustments relative to reference.");
  }

  return {
    totalStops,
    apertureStops,
    shutterStops,
    isoStops,
    brightnessMultiplier,
    direction,
    isNominalEquivalent,
    summaryText,
    contributingFactors,
    disclaimer: EXPOSURE_COMPARISON_DISCLAIMER,
  };
}

/**
 * Matches an ISO-adjusted EV value to a real-world ambient lighting scenario.
 */
export function getSceneLuminanceMatch(isoAdjustedEv: number): SceneLuminanceMatch {
  if (isoAdjustedEv >= 15.5) {
    return {
      scene: "Snow, Sand, or Direct Noon Glare",
      evRangeLabel: "EV 16+",
      advice: "Extremely bright light. Fast shutter speeds (1/2000s+) or smaller apertures prevent highlight clipping.",
    };
  }
  if (isoAdjustedEv >= 13.5) {
    return {
      scene: "Bright Direct Sunlight (Sunny 16)",
      evRangeLabel: "EV 14 – 15",
      advice: "Classic daylight conditions. Base ISO 100 works effortlessly with crisp shutter speeds.",
    };
  }
  if (isoAdjustedEv >= 11.5) {
    return {
      scene: "Open Shade or Hazy Overcast Sky",
      evRangeLabel: "EV 12 – 13",
      advice: "Soft, flattering light for portraits without harsh facial shadows.",
    };
  }
  if (isoAdjustedEv >= 8.5) {
    return {
      scene: "Heavy Clouds, Deep Shade, or Golden Sunset",
      evRangeLabel: "EV 9 – 11",
      advice: "Dropping light levels. Use wider apertures (f/2.8–f/4) or ISO 400–800 to keep handheld shots sharp.",
    };
  }
  if (isoAdjustedEv >= 5.5) {
    return {
      scene: "Bright Indoor Office / Retail Space",
      evRangeLabel: "EV 6 – 8",
      advice: "Artificial lighting requires fast prime lenses or elevated ISO (800–1600) for comfortable handheld speeds.",
    };
  }
  if (isoAdjustedEv >= 2.5) {
    return {
      scene: "Warm Domestic Room / Evening Cafe",
      evRangeLabel: "EV 3 – 5",
      advice: "Dim interior ambient light. Combine wide aperture (f/1.4–f/2.8) with ISO 1600–3200.",
    };
  }
  if (isoAdjustedEv >= -0.5) {
    return {
      scene: "Illuminated Night Streetscape",
      evRangeLabel: "EV 0 – 2",
      advice: "Mount the camera on a tripod at ISO 100 and let multi-second shutter speeds gather clean light.",
    };
  }
  return {
    scene: "Deep Night / Moonless Starry Sky",
    evRangeLabel: "EV < 0",
    advice: "Ultra-low photon environment. Tripod required with wide aperture (f/1.4–f/2.8), 15s–30s shutter, and high ISO.",
  };
}

/**
 * Computes equivalent reciprocal aperture + closest practical shutter combinations
 * preserving the same overall exposure (same ISO & total scene EV).
 */
export function getReciprocalEquivalents(settings: CameraSettings): ReciprocalEquivalent[] {
  validateCameraSettings(settings);
  const currentEv100 = calculateEV100(settings.aperture, settings.shutterSpeedSec);
  const targets: Array<{ aperture: number; useCase: string }> = [
    { aperture: 1.4, useCase: "Ultra-Shallow Bokeh" },
    { aperture: 2.8, useCase: "Portrait Isolation" },
    { aperture: 5.6, useCase: "Balanced Everyday" },
    { aperture: 8, useCase: "Peak Lens Sharpness" },
    { aperture: 11, useCase: "Deep Landscape Focus" },
  ];

  return targets.map(({ aperture, useCase }) => {
    const exactTime = (aperture * aperture) / Math.pow(2, currentEv100);
    const minSupported = SHUTTER_SPEED_OPTIONS[0].value;
    const maxSupported = SHUTTER_SPEED_OPTIONS[SHUTTER_SPEED_OPTIONS.length - 1].value;
    const isWithinStandardRange = exactTime >= minSupported * 0.9 && exactTime <= maxSupported * 1.1;

    return {
      aperture,
      apertureLabel: formatApertureLabel(aperture),
      shutterSpeedSec: exactTime,
      shutterLabel: formatShutterLabel(exactTime),
      isWithinStandardRange,
      useCaseLabel: useCase,
    };
  });
}

/**
 * Produces plain-English beginner photography explanations for ISO, Aperture, Shutter Speed,
 * EV100 vs ISO-adjusted EV, and optional reference comparison.
 */
export function getExposureExplanation(
  settings: CameraSettings,
  comparison?: ExposureDifferenceResult | null
): ExposureExplanation {
  validateCameraSettings(settings);

  const isoOption = findClosestIsoOption(settings.iso);
  const apertureOption = findClosestApertureOption(settings.aperture);
  const shutterOption = findClosestShutterOption(settings.shutterSpeedSec);

  const ev100 = calculateEV100(settings.aperture, settings.shutterSpeedSec);
  const isoAdjustedEv = calculateISOAdjustedEV(ev100, settings.iso);
  const sceneMatch = getSceneLuminanceMatch(isoAdjustedEv);

  return {
    iso: {
      title: isoOption.label,
      sensitivityDetail: isoOption.sensitivitySummary,
      brightnessDetail: isoOption.brightnessEffect,
      noiseDetail: `${isoOption.noiseLevel} noise expectation: ${isoOption.noiseExplanation}`,
    },
    aperture: {
      title: apertureOption.label,
      openingRule:
        "Smaller f-number = larger aperture opening = more light. Larger f-number = smaller aperture opening = less light.",
      brightnessDetail: apertureOption.brightnessEffect,
      depthOfFieldDetail: apertureOption.depthOfFieldEffect,
      backgroundBlurDetail: apertureOption.diffractionWarning
        ? `${apertureOption.backgroundBlurExplanation} Caution: ${apertureOption.diffractionWarning}`
        : apertureOption.backgroundBlurExplanation,
    },
    shutterSpeed: {
      title: shutterOption.label,
      durationDetail: `Exposure duration: ${shutterOption.durationDisplay} (${shutterOption.category}).`,
      brightnessDetail: `Faster shutter speeds shorten sensor exposure time (darker); slower speeds keep the shutter open longer (brighter). Currently: ${shutterOption.brightnessEffect}`,
      motionDetail: `${shutterOption.motionBehavior} ${shutterOption.handheldGuidance}`,
    },
    evSummary: {
      ev100Meaning: `EV100 (${ev100.toFixed(1)}) measures only how much light the lens aperture (${apertureOption.label}) and shutter duration (${shutterOption.label}) let hit the sensor, fixed to ISO 100.`,
      isoAdjustedMeaning: `ISO-adjusted EV (${isoAdjustedEv.toFixed(1)}) adjusts EV100 for your ${isoOption.label} gain (${formatSignedStops(Math.log2(settings.iso / 100))} stops sensitivity offset), matching ambient scene brightness.`,
      sceneMatch,
    },
    comparisonSummary: comparison
      ? comparison.summaryText
      : "No reference setting saved yet. Save your current settings to measure exact exposure stop shifts.",
  };
}

export function findClosestIsoOption(iso: number): IsoOption {
  return ISO_OPTIONS.reduce((closest, curr) =>
    Math.abs(curr.value - iso) < Math.abs(closest.value - iso) ? curr : closest
  );
}

export function findClosestApertureOption(aperture: number): ApertureOption {
  return APERTURE_OPTIONS.reduce((closest, curr) =>
    Math.abs(curr.value - aperture) < Math.abs(closest.value - aperture) ? curr : closest
  );
}

export function findClosestShutterOption(shutterSpeedSec: number): ShutterSpeedOption {
  return SHUTTER_SPEED_OPTIONS.reduce((closest, curr) =>
    Math.abs(Math.log2(curr.value) - Math.log2(shutterSpeedSec)) <
    Math.abs(Math.log2(closest.value) - Math.log2(shutterSpeedSec))
      ? curr
      : closest
  );
}

export function formatApertureLabel(aperture: number): string {
  const exact = APERTURE_OPTIONS.find((opt) => Math.abs(opt.value - aperture) < 0.01);
  if (exact) return exact.label;
  return `f/${Number(aperture.toFixed(1))}`;
}

export function formatShutterLabel(shutterSpeedSec: number): string {
  const exact = SHUTTER_SPEED_OPTIONS.find(
    (opt) => Math.abs(opt.value - shutterSpeedSec) / Math.max(opt.value, 1e-6) < 0.02
  );
  if (exact) return exact.label;

  if (shutterSpeedSec >= 1) {
    const rounded = Math.round(shutterSpeedSec * 10) / 10;
    return rounded === 1 ? "1 second" : `${rounded} seconds`;
  }

  const denominator = Math.max(1, Math.round(1 / shutterSpeedSec));
  return `1/${denominator}s`;
}

export function formatSignedStops(stops: number): string {
  const rounded = Math.round(stops * 100) / 100;
  if (Math.abs(rounded) < 0.01) {
    return "0.00";
  }
  const formatted = Math.abs(rounded).toFixed(2);
  return rounded > 0 ? `+${formatted}` : `-${formatted}`;
}
