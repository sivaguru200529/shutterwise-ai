import type {
  ConfidenceLevel,
  ExploreCategoryAnalysis,
  ExploreCategoryKey,
  ExploreConceptItem,
  ExploreObservation,
  ExplorePhotoCategoriesResult,
  ObservationKind,
} from "../types/explore";

export const EXPLORE_CATEGORY_KEYS: readonly ExploreCategoryKey[] = [
  "exposureLight",
  "cameraScience",
  "composition",
  "lighting",
  "colourTone",
  "photographyConcepts",
];

const VALID_OBSERVATION_KINDS = new Set<ObservationKind>([
  "visual_observation",
  "interpretation",
]);

const VALID_CONFIDENCE_LEVELS = new Set<ConfidenceLevel>([
  "high",
  "moderate",
  "low",
]);

export class ExploreAiResponseValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ExploreAiResponseValidationError";
  }
}

export function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function assertNonEmptyBoundedString(
  value: unknown,
  fieldPath: string,
  maxLength: number
): string {
  if (typeof value !== "string") {
    throw new ExploreAiResponseValidationError(
      `Expected string at "${fieldPath}", received ${typeof value}.`
    );
  }
  const trimmed = value.trim();
  if (trimmed.length === 0) {
    throw new ExploreAiResponseValidationError(
      `Field "${fieldPath}" must not be empty.`
    );
  }
  if (trimmed.length > maxLength) {
    return trimmed.slice(0, maxLength);
  }
  return trimmed;
}

function validateObservation(
  item: unknown,
  path: string
): ExploreObservation {
  if (!isPlainRecord(item)) {
    throw new ExploreAiResponseValidationError(
      `Expected observation object at "${path}".`
    );
  }

  const visibleObservation = assertNonEmptyBoundedString(
    item.visibleObservation,
    `${path}.visibleObservation`,
    500
  );
  const interpretation = assertNonEmptyBoundedString(
    item.interpretation,
    `${path}.interpretation`,
    600
  );

  if (
    typeof item.kind !== "string" ||
    !VALID_OBSERVATION_KINDS.has(item.kind as ObservationKind)
  ) {
    throw new ExploreAiResponseValidationError(
      `Invalid observation kind at "${path}.kind": expected "visual_observation" or "interpretation".`
    );
  }

  if (
    typeof item.confidence !== "string" ||
    !VALID_CONFIDENCE_LEVELS.has(item.confidence as ConfidenceLevel)
  ) {
    throw new ExploreAiResponseValidationError(
      `Invalid confidence level at "${path}.confidence": expected "high", "moderate", or "low".`
    );
  }

  return {
    visibleObservation,
    interpretation,
    kind: item.kind as ObservationKind,
    confidence: item.confidence as ConfidenceLevel,
  };
}

function validateConceptItem(item: unknown, path: string): ExploreConceptItem {
  if (!isPlainRecord(item)) {
    throw new ExploreAiResponseValidationError(
      `Expected concept object at "${path}".`
    );
  }

  return {
    name: assertNonEmptyBoundedString(item.name, `${path}.name`, 120),
    meaning: assertNonEmptyBoundedString(item.meaning, `${path}.meaning`, 400),
    appearanceInPhoto: assertNonEmptyBoundedString(
      item.appearanceInPhoto,
      `${path}.appearanceInPhoto`,
      450
    ),
    whyItMatters: assertNonEmptyBoundedString(
      item.whyItMatters,
      `${path}.whyItMatters`,
      400
    ),
  };
}

function validateCategoryBlock(
  rawBlock: unknown,
  categoryKey: ExploreCategoryKey
): ExploreCategoryAnalysis {
  if (!isPlainRecord(rawBlock)) {
    throw new ExploreAiResponseValidationError(
      `Missing or invalid category object "${categoryKey}".`
    );
  }

  const title = assertNonEmptyBoundedString(
    rawBlock.title,
    `${categoryKey}.title`,
    120
  );
  const summary = assertNonEmptyBoundedString(
    rawBlock.summary,
    `${categoryKey}.summary`,
    800
  );

  if (!Array.isArray(rawBlock.observations) || rawBlock.observations.length === 0) {
    throw new ExploreAiResponseValidationError(
      `Category "${categoryKey}.observations" must contain at least one observation.`
    );
  }
  const observations = rawBlock.observations
    .slice(0, 6)
    .map((obs, idx) => validateObservation(obs, `${categoryKey}.observations[${idx}]`));

  const technicalExplanation = assertNonEmptyBoundedString(
    rawBlock.technicalExplanation,
    `${categoryKey}.technicalExplanation`,
    1500
  );

  if (!Array.isArray(rawBlock.concepts) || rawBlock.concepts.length === 0) {
    throw new ExploreAiResponseValidationError(
      `Category "${categoryKey}.concepts" must contain at least one photography concept.`
    );
  }
  const concepts = rawBlock.concepts
    .slice(0, 5)
    .map((c, idx) => validateConceptItem(c, `${categoryKey}.concepts[${idx}]`));

  const learningTakeaway = assertNonEmptyBoundedString(
    rawBlock.learningTakeaway,
    `${categoryKey}.learningTakeaway`,
    600
  );

  if (!Array.isArray(rawBlock.uncertainties) || rawBlock.uncertainties.length === 0) {
    throw new ExploreAiResponseValidationError(
      `Category "${categoryKey}.uncertainties" must include at least one explicit uncertainty statement.`
    );
  }

  const uncertainties = rawBlock.uncertainties
    .slice(0, 5)
    .map((u, idx) =>
      assertNonEmptyBoundedString(u, `${categoryKey}.uncertainties[${idx}]`, 400)
    );

  return {
    title,
    summary,
    observations,
    technicalExplanation,
    concepts,
    learningTakeaway,
    uncertainties,
  };
}

/**
 * Parses and strictly validates raw string JSON from Groq Vision across all 6 required categories.
 * Throws ExploreAiResponseValidationError on non-JSON or schema violations so callers never trust model output blindly.
 */
export function parseAndValidateExploreVisionResponse(
  rawContent: string
): ExplorePhotoCategoriesResult {
  if (typeof rawContent !== "string" || rawContent.trim().length === 0) {
    throw new ExploreAiResponseValidationError(
      "Vision model returned an empty response string."
    );
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawContent.trim());
  } catch {
    throw new ExploreAiResponseValidationError(
      "Vision model output could not be parsed as valid JSON."
    );
  }

  if (!isPlainRecord(parsed)) {
    throw new ExploreAiResponseValidationError(
      "Vision model response root must be a JSON object."
    );
  }

  const exposureLight = validateCategoryBlock(parsed.exposureLight, "exposureLight");
  const cameraScience = validateCategoryBlock(parsed.cameraScience, "cameraScience");
  const composition = validateCategoryBlock(parsed.composition, "composition");
  const lighting = validateCategoryBlock(parsed.lighting, "lighting");
  const colourTone = validateCategoryBlock(parsed.colourTone, "colourTone");
  const photographyConcepts = validateCategoryBlock(
    parsed.photographyConcepts,
    "photographyConcepts"
  );

  return {
    exposureLight,
    cameraScience,
    composition,
    lighting,
    colourTone,
    photographyConcepts,
  };
}

function createCategoryBlockJsonSchema(): Record<string, unknown> {
  return {
    type: "object",
    additionalProperties: false,
    required: [
      "title",
      "summary",
      "observations",
      "technicalExplanation",
      "concepts",
      "learningTakeaway",
      "uncertainties",
    ],
    properties: {
      title: { type: "string" },
      summary: { type: "string" },
      observations: {
        type: "array",
        items: {
          type: "object",
          additionalProperties: false,
          required: ["visibleObservation", "interpretation", "kind", "confidence"],
          properties: {
            visibleObservation: { type: "string" },
            interpretation: { type: "string" },
            kind: {
              type: "string",
              enum: ["visual_observation", "interpretation"],
            },
            confidence: {
              type: "string",
              enum: ["high", "moderate", "low"],
            },
          },
        },
      },
      technicalExplanation: { type: "string" },
      concepts: {
        type: "array",
        items: {
          type: "object",
          additionalProperties: false,
          required: ["name", "meaning", "appearanceInPhoto", "whyItMatters"],
          properties: {
            name: { type: "string" },
            meaning: { type: "string" },
            appearanceInPhoto: { type: "string" },
            whyItMatters: { type: "string" },
          },
        },
      },
      learningTakeaway: { type: "string" },
      uncertainties: {
        type: "array",
        items: { type: "string" },
      },
    },
  };
}

/**
 * Explicit JSON Schema compatible with Groq Structured Outputs (strict: true).
 * Mirrors every field and category expected by parseAndValidateExploreVisionResponse().
 */
export const EXPLORE_PHOTO_JSON_SCHEMA: Record<string, unknown> = {
  type: "object",
  additionalProperties: false,
  required: [...EXPLORE_CATEGORY_KEYS],
  properties: {
    exposureLight: createCategoryBlockJsonSchema(),
    cameraScience: createCategoryBlockJsonSchema(),
    composition: createCategoryBlockJsonSchema(),
    lighting: createCategoryBlockJsonSchema(),
    colourTone: createCategoryBlockJsonSchema(),
    photographyConcepts: createCategoryBlockJsonSchema(),
  },
};

export const EXPLORE_PHOTO_RESPONSE_FORMAT = {
  type: "json_schema" as const,
  json_schema: {
    name: "explore_photograph_analysis",
    strict: true,
    schema: EXPLORE_PHOTO_JSON_SCHEMA,
  },
};
