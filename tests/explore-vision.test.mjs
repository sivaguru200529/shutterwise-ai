import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { Buffer } from "node:buffer";
import { register } from "node:module";
import Groq from "groq-sdk";

// Resolve extensionless TypeScript imports inside src/lib cleanly when run directly under Node test runner
register(
  `data:text/javascript,${encodeURIComponent(`
    import { existsSync } from "node:fs";
    import { fileURLToPath } from "node:url";
    export async function resolve(specifier, context, nextResolve) {
      if (
        (specifier.startsWith("./") || specifier.startsWith("../")) &&
        !/\\.[a-z0-9]+$/i.test(specifier)
      ) {
        try {
          const tsUrl = new URL(specifier + ".ts", context.parentURL);
          if (existsSync(fileURLToPath(tsUrl))) {
            return { shortCircuit: true, url: tsUrl.href };
          }
        } catch {}
      }
      return nextResolve(specifier, context);
    }
  `)}`
);

const { createExplorePhotoPostHandler } = await import(
  "../src/lib/explore-route-handler.ts"
);
const { createExploreLimiterState } = await import(
  "../src/lib/explore-rate-limiter.ts"
);
const {
  createGroqVisionSdkClient,
  EXPLORE_PRIVACY_DISCLOSURE,
  EXPLORE_VISION_MAX_COMPLETION_TOKENS,
  isQwenVisionModel,
} = await import("../src/lib/explore-vision.ts");
const {
  EXPLORE_CATEGORY_KEYS,
  EXPLORE_PHOTO_JSON_SCHEMA,
  EXPLORE_PHOTO_RESPONSE_FORMAT,
  parseAndValidateExploreVisionResponse,
} = await import("../src/lib/explore-schema.ts");
const { DEFAULT_GROQ_MODEL, isGroqConfigured } = await import(
  "../src/lib/groq.ts"
);
const { PHOTOGRAPHY_MENTOR_SYSTEM_INSTRUCTION } = await import(
  "../src/lib/system-prompt.ts"
);
const { checkRateLimit } = await import("../src/lib/rate-limiter.ts");

/** Builds a compact valid JPEG binary fixture cleanly starting with SOI FF D8 FF E0 */
function createSampleJpegDataUrl(fillByte = 0x11) {
  const bytes = new Uint8Array(48);
  bytes[0] = 0xff;
  bytes[1] = 0xd8;
  bytes[2] = 0xff;
  bytes[3] = 0xe0;
  for (let i = 4; i < 46; i++) bytes[i] = fillByte;
  bytes[46] = 0xff;
  bytes[47] = 0xd9;
  const b64 = Buffer.from(bytes).toString("base64");
  return `data:image/jpeg;base64,${b64}`;
}

function createZeroHistogram() {
  const arr = new Array(256).fill(0);
  arr[128] = 10000;
  return arr;
}

function createValidPayload(overrides = {}) {
  return {
    optimizedImage: {
      dataUrl: createSampleJpegDataUrl(),
      mimeType: "image/jpeg",
      width: 1280,
      height: 853,
      byteSize: 48,
      strippedMetadata: true,
    },
    exif: {
      make: "TestCam",
      model: "DemoMirrorless",
      lensModel: "35mm f/1.8",
      focalLength: "35 mm",
      aperture: "f/2.8",
      shutterSpeed: "1/250 s",
      iso: "ISO 200",
      exposureCompensation: "0.0 EV",
      captureDate: "Not available",
      exifDimensions: "4000 × 2667 px",
      hasAnyExif: true,
      rawNumbers: {
        focalLengthMm: 35,
        focalLength35mmEq: 35,
        fNumber: 2.8,
        exposureTimeSeconds: 0.004,
        isoValue: 200,
        exposureBiasEv: 0,
      },
    },
    metrics: {
      originalWidth: 4000,
      originalHeight: 2667,
      aspectRatioLabel: "3:2",
      analyzedWidth: 640,
      analyzedHeight: 427,
      opaquePixelCount: 273280,
      transparentPixelCount: 0,
      transparentPixelPct: 0,
      meanLuminance: 118.5,
      shadowDistributionPct: 24.2,
      midtoneDistributionPct: 58.1,
      highlightDistributionPct: 17.7,
      nearBlackPixelPct: 1.8,
      nearWhitePixelPct: 0.9,
      histogram: {
        red: createZeroHistogram(),
        green: createZeroHistogram(),
        blue: createZeroHistogram(),
        luminance: createZeroHistogram(),
        analyzedOpaquePixels: 273280,
      },
      edgeContrastHeuristic: {
        score: 42,
        label: "Moderate Edge Contrast",
      },
    },
    ...overrides,
  };
}

function makeMockCategory(title) {
  return {
    title,
    summary: `${title} summary describing visible patterns without judging artistic intent.`,
    observations: [
      {
        visibleObservation: "Midtones occupy the largest share of decoded opaque pixels.",
        interpretation: "This tonal distribution preserves subtle mid-range gradations.",
        kind: "visual_observation",
        confidence: "high",
      },
      {
        visibleObservation: "Shadows retain structure with low near-black pixel clipping.",
        interpretation: "Light may be diffused gently across darker planes.",
        kind: "interpretation",
        confidence: "moderate",
      },
    ],
    technicalExplanation: `${title} technical explanation grounded strictly in visible appearance and supplied metrics.`,
    concepts: [
      {
        name: `${title} Core Principle`,
        meaning: "A foundational concept shaping visual form and tonal rendition.",
        appearanceInPhoto: "Observed across the primary lit subject plane.",
        whyItMatters: "Helps beginners anticipate how light and camera choices translate visually.",
      },
    ],
    learningTakeaway: `Explore how ${title.toLowerCase()} works in harmony with scene conditions.`,
    uncertainties: [
      "Original scene metering and post-processing adjustments cannot be confirmed from an 8-bit preview.",
    ],
  };
}

function createValidMockCategoriesJson() {
  return JSON.stringify({
    exposureLight: makeMockCategory("Exposure & Light"),
    cameraScience: makeMockCategory("Camera Science"),
    composition: makeMockCategory("Composition"),
    lighting: makeMockCategory("Lighting"),
    colourTone: makeMockCategory("Colour & Tone"),
    photographyConcepts: makeMockCategory("Photography Concepts"),
  });
}

function makeJsonPostRequest(body, headers = {}) {
  const textBody = typeof body === "string" ? body : JSON.stringify(body);
  return new Request("http://127.0.0.1:3099/api/explore-photo", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      ...headers,
    },
    body: textBody,
  });
}

const TEST_ENV = {
  GROQ_API_KEY: "gsk_mocked_test_secret_never_sent_to_network_1234567890",
  GROQ_VISION_MODEL: "qwen/qwen3.8-27b",
};

describe("Explore This Photograph — Milestone 3 Groq Vision Backend (Mocked)", () => {
  it("1 & 10. Accepts valid request and returns validated 6-category consolidated response from 1 Groq call", async () => {
    let callCount = 0;
    let capturedParams = null;

    const mockClient = {
      chat: {
        completions: {
          create: async (params) => {
            callCount++;
            capturedParams = params;
            return {
              choices: [
                {
                  finish_reason: "stop",
                  message: { content: createValidMockCategoriesJson() },
                },
              ],
              usage: {
                completion_tokens: 1450,
                prompt_tokens: 1120,
                total_tokens: 2570,
                completion_tokens_details: { reasoning_tokens: 0 },
              },
            };
          },
        },
      },
    };

    const handler = createExplorePhotoPostHandler({
      env: TEST_ENV,
      client: mockClient,
      limiterState: createExploreLimiterState(),
    });

    const payload = createValidPayload();
    const res = await handler(makeJsonPostRequest(payload));
    const json = await res.json();

    assert.equal(res.status, 200);
    assert.equal(callCount, 1);
    assert.equal(json.singleRequestConsolidated, true);
    assert.equal(json.model, "qwen/qwen3.8-27b");
    assert.equal(json.privacyDisclosure, EXPLORE_PRIVACY_DISCLOSURE);
    assert.equal(Object.keys(json.categories).length, 6);
    for (const key of EXPLORE_CATEGORY_KEYS) {
      assert.ok(json.categories[key], `Missing category "${key}"`);
      assert.ok(json.categories[key].observations.length >= 1);
      assert.ok(json.categories[key].concepts.length >= 1);
      assert.ok(json.categories[key].uncertainties.length >= 1);
    }
    assert.equal(json.categories.exposureLight.title, "Exposure & Light");
    assert.equal(json.categories.photographyConcepts.concepts.length, 1);

    // Verify multimodal payload + strict JSON schema + Qwen reasoning settings in 1 request
    assert.equal(EXPLORE_VISION_MAX_COMPLETION_TOKENS, 4096);
    assert.equal(capturedParams.model, "qwen/qwen3.8-27b");
    assert.equal(capturedParams.reasoning_effort, "none");
    assert.equal(capturedParams.max_completion_tokens, 4096);
    assert.deepEqual(capturedParams.response_format, EXPLORE_PHOTO_RESPONSE_FORMAT);
    assert.equal(capturedParams.response_format.type, "json_schema");
    assert.equal(capturedParams.response_format.json_schema.strict, true);
    assert.equal(capturedParams.messages[0].role, "system");
    assert.equal(capturedParams.messages[1].role, "user");
    assert.equal(capturedParams.messages[1].content[1].type, "image_url");
    assert.equal(
      capturedParams.messages[1].content[1].image_url.url,
      payload.optimizedImage.dataUrl
    );
  });

  it("2. Rejects invalid JSON, wrong HTTP method, and unsupported Content-Type", async () => {
    const handler = createExplorePhotoPostHandler({
      env: TEST_ENV,
      limiterState: createExploreLimiterState(),
    });

    const badJsonRes = await handler(makeJsonPostRequest("{broken json"));
    assert.equal(badJsonRes.status, 400);
    assert.equal((await badJsonRes.json()).code, "INVALID_REQUEST");

    const badMethodRes = await handler(
      new Request("http://127.0.0.1:3099/api/explore-photo", { method: "GET" })
    );
    assert.equal(badMethodRes.status, 405);

    const badContentTypeRes = await handler(
      new Request("http://127.0.0.1:3099/api/explore-photo", {
        method: "POST",
        headers: { "content-type": "text/plain" },
        body: "plain text",
      })
    );
    assert.equal(badContentTypeRes.status, 415);
    assert.equal((await badContentTypeRes.json()).code, "UNSUPPORTED_MEDIA_TYPE");
  });

  it("3. Rejects missing image payload", async () => {
    const handler = createExplorePhotoPostHandler({
      env: TEST_ENV,
      limiterState: createExploreLimiterState(),
    });

    const missingImg = createValidPayload();
    delete missingImg.optimizedImage;
    const res1 = await handler(makeJsonPostRequest(missingImg));
    assert.equal(res1.status, 400);
    assert.equal((await res1.json()).code, "INVALID_REQUEST");

    const emptyDataUrl = createValidPayload({
      optimizedImage: {
        dataUrl: "",
        mimeType: "image/jpeg",
        width: 800,
        height: 600,
        byteSize: 48,
        strippedMetadata: true,
      },
    });
    const res2 = await handler(makeJsonPostRequest(emptyDataUrl));
    assert.equal(res2.status, 400);
  });

  it("4. Rejects unsupported MIME types, external URLs, and non-JPEG spoofed data URLs", async () => {
    const handler = createExplorePhotoPostHandler({
      env: TEST_ENV,
      limiterState: createExploreLimiterState(),
    });

    const svgRes = await handler(
      makeJsonPostRequest(
        createValidPayload({
          optimizedImage: {
            dataUrl: "data:image/svg+xml;base64,PHN2Zy8+",
            mimeType: "image/png",
            width: 800,
            height: 600,
            byteSize: 48,
            strippedMetadata: true,
          },
        })
      )
    );
    assert.equal(svgRes.status, 415);
    assert.equal((await svgRes.json()).code, "UNSUPPORTED_MEDIA_TYPE");

    const urlRes = await handler(
      makeJsonPostRequest(
        createValidPayload({
          optimizedImage: {
            dataUrl: "https://example.com/photo.jpg",
            mimeType: "image/jpeg",
            width: 800,
            height: 600,
            byteSize: 48,
            strippedMetadata: true,
          },
        })
      )
    );
    assert.equal(urlRes.status, 400);

    // SVG bytes disguised as data:image/jpeg
    const spoofedRes = await handler(
      makeJsonPostRequest(
        createValidPayload({
          optimizedImage: {
            dataUrl: `data:image/jpeg;base64,${Buffer.from("<svg xmlns='x'></svg>").toString("base64")}`,
            mimeType: "image/jpeg",
            width: 800,
            height: 600,
            byteSize: 48,
            strippedMetadata: true,
          },
        })
      )
    );
    assert.equal(spoofedRes.status, 415);
    assert.equal((await spoofedRes.json()).code, "UNSUPPORTED_MEDIA_TYPE");
  });

  it("5. Rejects oversized payloads via Content-Length, raw byte limit, and over-limit dimensions", async () => {
    const handler = createExplorePhotoPostHandler({
      env: TEST_ENV,
      limiterState: createExploreLimiterState(),
    });

    const hugeHeaderRes = await handler(
      makeJsonPostRequest(createValidPayload(), {
        "content-length": String(5 * 1024 * 1024),
      })
    );
    assert.equal(hugeHeaderRes.status, 413);
    assert.equal((await hugeHeaderRes.json()).code, "PAYLOAD_TOO_LARGE");

    const overDimRes = await handler(
      makeJsonPostRequest(
        createValidPayload({
          optimizedImage: {
            dataUrl: createSampleJpegDataUrl(),
            mimeType: "image/jpeg",
            width: 2400,
            height: 1600,
            byteSize: 48,
            strippedMetadata: true,
          },
        })
      )
    );
    assert.equal(overDimRes.status, 400);
  });

  it("6. Handles missing metadata cleanly without inventing EXIF, and rejects sensitive GPS/serial keys", async () => {
    let promptSeen = "";
    const handler = createExplorePhotoPostHandler({
      env: TEST_ENV,
      limiterState: createExploreLimiterState(),
      client: {
        chat: {
          completions: {
            create: async (params) => {
              promptSeen = params.messages[1].content[0].text;
              return {
                choices: [{ message: { content: createValidMockCategoriesJson() } }],
              };
            },
          },
        },
      },
    });

    const noExifPayload = createValidPayload();
    delete noExifPayload.exif;
    const okRes = await handler(makeJsonPostRequest(noExifPayload));
    assert.equal(okRes.status, 200);
    assert.match(promptSeen, /EXIF Telemetry Available: No/);
    assert.match(promptSeen, /Not available/);

    const gpsInjectionRes = await handler(
      makeJsonPostRequest(
        createValidPayload({
          exif: { make: "Cam", gpsLatitude: 37.77 },
        })
      )
    );
    assert.equal(gpsInjectionRes.status, 400);
    assert.equal((await gpsInjectionRes.json()).code, "INVALID_REQUEST");
  });

  it("7. Rejects invalid deterministic metrics and malformed histogram bounds", async () => {
    const handler = createExplorePhotoPostHandler({
      env: TEST_ENV,
      limiterState: createExploreLimiterState(),
    });

    const badLuma = createValidPayload();
    badLuma.metrics.meanLuminance = 280;
    assert.equal((await handler(makeJsonPostRequest(badLuma))).status, 400);

    const badHistLen = createValidPayload();
    badHistLen.metrics.histogram.red = [1, 2, 3];
    const histRes = await handler(makeJsonPostRequest(badHistLen));
    assert.equal(histRes.status, 400);
    assert.equal((await histRes.json()).code, "INVALID_REQUEST");

    const badHistNeg = createValidPayload();
    badHistNeg.metrics.histogram.luminance[10] = -5;
    assert.equal((await handler(makeJsonPostRequest(badHistNeg))).status, 400);
  });

  it("8. Returns controlled 503 CONFIG_MISSING when GROQ_API_KEY is missing without calling Groq", async () => {
    let called = 0;
    const handler = createExplorePhotoPostHandler({
      env: { GROQ_VISION_MODEL: "qwen/qwen3.8-27b" },
      limiterState: createExploreLimiterState(),
      client: {
        chat: {
          completions: {
            create: async () => {
              called++;
              return { choices: [] };
            },
          },
        },
      },
    });

    const res = await handler(makeJsonPostRequest(createValidPayload()));
    const body = await res.json();
    assert.equal(res.status, 503);
    assert.equal(body.code, "CONFIG_MISSING");
    assert.equal(called, 0);
  });

  it("9. Returns controlled 503 CONFIG_MISSING when GROQ_VISION_MODEL is missing (no silent fallback)", async () => {
    let called = 0;
    const handler = createExplorePhotoPostHandler({
      env: { GROQ_API_KEY: "gsk_test_only" },
      limiterState: createExploreLimiterState(),
      client: {
        chat: {
          completions: {
            create: async () => {
              called++;
              return { choices: [] };
            },
          },
        },
      },
    });

    const res = await handler(makeJsonPostRequest(createValidPayload()));
    const body = await res.json();
    assert.equal(res.status, 503);
    assert.equal(body.code, "CONFIG_MISSING");
    assert.equal(called, 0);
  });

  it("11 & 12. Rejects invalid JSON, truncated completions, empty content, and schema violations safely (502)", async () => {
    const badJsonHandler = createExplorePhotoPostHandler({
      env: TEST_ENV,
      limiterState: createExploreLimiterState(),
      client: {
        chat: {
          completions: {
            create: async () => ({
              choices: [
                {
                  finish_reason: "stop",
                  message: { content: "Here is my photography review {broken" },
                },
              ],
            }),
          },
        },
      },
    });

    const badJsonRes = await badJsonHandler(makeJsonPostRequest(createValidPayload()));
    assert.equal(badJsonRes.status, 502);
    assert.equal((await badJsonRes.json()).code, "INVALID_AI_RESPONSE");

    // Valid JSON missing one required category (or American spelling typo)
    const partialJson = JSON.parse(createValidMockCategoriesJson());
    delete partialJson.colourTone;
    partialJson.colorTone = makeMockCategory("Color & Tone");
    const missingCatHandler = createExplorePhotoPostHandler({
      env: TEST_ENV,
      limiterState: createExploreLimiterState(),
      client: {
        chat: {
          completions: {
            create: async () => ({
              choices: [
                {
                  finish_reason: "stop",
                  message: { content: JSON.stringify(partialJson) },
                },
              ],
            }),
          },
        },
      },
    });

    const missingCatRes = await missingCatHandler(makeJsonPostRequest(createValidPayload()));
    assert.equal(missingCatRes.status, 502);
    assert.equal((await missingCatRes.json()).code, "INVALID_AI_RESPONSE");

    // Empty completion content (finish_reason=stop)
    let emptyCalls = 0;
    const emptyContentLogs = [];
    const emptyContentHandler = createExplorePhotoPostHandler({
      env: TEST_ENV,
      limiterState: createExploreLimiterState(),
      logger: {
        info: () => {},
        error: (msg) => emptyContentLogs.push(msg),
      },
      client: {
        chat: {
          completions: {
            create: async () => {
              emptyCalls++;
              return {
                choices: [{ finish_reason: "stop", message: { content: "   " } }],
                usage: { completion_tokens: 12 },
              };
            },
          },
        },
      },
    });
    const emptyContentRes = await emptyContentHandler(makeJsonPostRequest(createValidPayload()));
    assert.equal(emptyContentRes.status, 502);
    assert.equal((await emptyContentRes.json()).code, "INVALID_AI_RESPONSE");
    assert.equal(emptyCalls, 1);
    assert.match(emptyContentLogs.join("\n"), /finish_reason=stop/);

    // Truncated completion (finish_reason=length) with partial JSON
    let truncatedCalls = 0;
    const truncatedLogs = [];
    const truncatedHandler = createExplorePhotoPostHandler({
      env: TEST_ENV,
      limiterState: createExploreLimiterState(),
      logger: {
        info: () => {},
        error: (msg) => truncatedLogs.push(msg),
      },
      client: {
        chat: {
          completions: {
            create: async () => {
              truncatedCalls++;
              return {
                choices: [
                  {
                    finish_reason: "length",
                    message: { content: '{"exposureLight":{"title":"Exposure & Light"' },
                  },
                ],
                usage: {
                  completion_tokens: 4096,
                  completion_tokens_details: { reasoning_tokens: 0 },
                },
              };
            },
          },
        },
      },
    });
    const truncatedRes = await truncatedHandler(makeJsonPostRequest(createValidPayload()));
    const truncatedBody = await truncatedRes.json();
    assert.equal(truncatedRes.status, 502);
    assert.equal(truncatedBody.code, "INVALID_AI_RESPONSE");
    assert.doesNotMatch(truncatedBody.error, /finish_reason|completionTokens/);
    assert.equal(truncatedCalls, 1);
    assert.match(truncatedLogs.join("\n"), /finish_reason=length/);
    assert.match(truncatedLogs.join("\n"), /completionTokens=4096/);

    // Truncated completion (finish_reason=length) with null content due to reasoning consumption
    const reasoningExhaustedLogs = [];
    const reasoningExhaustedHandler = createExplorePhotoPostHandler({
      env: TEST_ENV,
      limiterState: createExploreLimiterState(),
      logger: {
        info: () => {},
        error: (msg) => reasoningExhaustedLogs.push(msg),
      },
      client: {
        chat: {
          completions: {
            create: async () => ({
              choices: [
                {
                  finish_reason: "length",
                  message: { content: null, reasoning: "internal draft reasoning" },
                },
              ],
              usage: {
                completion_tokens: 4096,
                completion_tokens_details: { reasoning_tokens: 4096 },
              },
            }),
          },
        },
      },
    });
    const exhaustedRes = await reasoningExhaustedHandler(
      makeJsonPostRequest(createValidPayload())
    );
    assert.equal(exhaustedRes.status, 502);
    assert.equal((await exhaustedRes.json()).code, "INVALID_AI_RESPONSE");
    assert.match(reasoningExhaustedLogs.join("\n"), /reasoningTokens=4096/);

    // Schema helper directly rejects invalid enums, empty strings, empty arrays, and non-objects
    assert.throws(() => parseAndValidateExploreVisionResponse("[]"), /JSON object/);
    assert.throws(() => parseAndValidateExploreVisionResponse(""), /empty response/);

    const badConfidence = JSON.parse(createValidMockCategoriesJson());
    badConfidence.lighting.observations[0].confidence = "certain";
    assert.throws(
      () => parseAndValidateExploreVisionResponse(JSON.stringify(badConfidence)),
      /confidence/
    );

    const badKind = JSON.parse(createValidMockCategoriesJson());
    badKind.composition.observations[0].kind = "observation";
    assert.throws(
      () => parseAndValidateExploreVisionResponse(JSON.stringify(badKind)),
      /kind/
    );

    const emptyConcepts = JSON.parse(createValidMockCategoriesJson());
    emptyConcepts.cameraScience.concepts = [];
    assert.throws(
      () => parseAndValidateExploreVisionResponse(JSON.stringify(emptyConcepts)),
      /concepts/
    );

    const emptySummary = JSON.parse(createValidMockCategoriesJson());
    emptySummary.exposureLight.summary = "   ";
    assert.throws(
      () => parseAndValidateExploreVisionResponse(JSON.stringify(emptySummary)),
      /must not be empty/
    );
  });

  it("12b. Strict JSON schema enforces all 6 categories, additionalProperties: false, and Qwen reasoning gating", async () => {
    assert.equal(EXPLORE_PHOTO_JSON_SCHEMA.type, "object");
    assert.equal(EXPLORE_PHOTO_JSON_SCHEMA.additionalProperties, false);
    assert.deepEqual(EXPLORE_PHOTO_JSON_SCHEMA.required, [...EXPLORE_CATEGORY_KEYS]);

    for (const key of EXPLORE_CATEGORY_KEYS) {
      const catSchema = EXPLORE_PHOTO_JSON_SCHEMA.properties[key];
      assert.equal(catSchema.type, "object");
      assert.equal(catSchema.additionalProperties, false);
      assert.deepEqual(catSchema.required, [
        "title",
        "summary",
        "observations",
        "technicalExplanation",
        "concepts",
        "learningTakeaway",
        "uncertainties",
      ]);
      assert.equal(catSchema.properties.observations.items.additionalProperties, false);
      assert.deepEqual(catSchema.properties.observations.items.properties.kind.enum, [
        "visual_observation",
        "interpretation",
      ]);
      assert.deepEqual(catSchema.properties.observations.items.properties.confidence.enum, [
        "high",
        "moderate",
        "low",
      ]);
      assert.equal(catSchema.properties.concepts.items.additionalProperties, false);
    }

    assert.equal(isQwenVisionModel("qwen/qwen3.8-27b"), true);
    assert.equal(isQwenVisionModel("meta-llama/llama-4-scout-17b-16e-instruct"), false);

    let nonQwenParams = null;
    const nonQwenHandler = createExplorePhotoPostHandler({
      env: {
        GROQ_API_KEY: TEST_ENV.GROQ_API_KEY,
        GROQ_VISION_MODEL: "meta-llama/llama-4-scout-17b-16e-instruct",
      },
      limiterState: createExploreLimiterState(),
      client: {
        chat: {
          completions: {
            create: async (params) => {
              nonQwenParams = params;
              return {
                choices: [{ finish_reason: "stop", message: { content: createValidMockCategoriesJson() } }],
              };
            },
          },
        },
      },
    });

    const nonQwenRes = await nonQwenHandler(makeJsonPostRequest(createValidPayload()));
    assert.equal(nonQwenRes.status, 200);
    assert.equal("reasoning_effort" in nonQwenParams, false);
    assert.deepEqual(nonQwenParams.response_format, EXPLORE_PHOTO_RESPONSE_FORMAT);
  });

  it("13, 14, 15, 16 & 18. Handles 429, 401/403, 5xx, timeout cleanly with ZERO automatic retries", async () => {
    const fakeHeaders = new Headers({ "retry-after": "15" });

    // 13 & 18: Provider HTTP 429 — verify exactly 1 attempt
    let count429 = 0;
    const h429 = createExplorePhotoPostHandler({
      env: TEST_ENV,
      limiterState: createExploreLimiterState(),
      disableCache: true,
      client: {
        chat: {
          completions: {
            create: async () => {
              count429++;
              throw new Groq.RateLimitError(429, {}, "Rate limit exceeded", fakeHeaders);
            },
          },
        },
      },
    });
    const res429 = await h429(makeJsonPostRequest(createValidPayload()));
    const body429 = await res429.json();
    assert.equal(res429.status, 429);
    assert.equal(body429.code, "RATE_LIMITED");
    assert.equal(body429.retryAfterSeconds, 15);
    assert.equal(count429, 1);

    // 14: Provider HTTP 401 & 403 — zero secret exposure
    for (const err of [
      new Groq.AuthenticationError(401, {}, "Invalid API key gsk_should_not_leak", new Headers()),
      new Groq.PermissionDeniedError(403, {}, "Forbidden model access", new Headers()),
    ]) {
      const hAuth = createExplorePhotoPostHandler({
        env: TEST_ENV,
        limiterState: createExploreLimiterState(),
        disableCache: true,
        client: {
          chat: {
            completions: {
              create: async () => {
                throw err;
              },
            },
          },
        },
      });
      const resAuth = await hAuth(makeJsonPostRequest(createValidPayload()));
      const bodyAuth = await resAuth.json();
      assert.equal(resAuth.status, 502);
      assert.equal(bodyAuth.code, "PROVIDER_AUTH_ERROR");
      assert.doesNotMatch(bodyAuth.error, /gsk_/);
    }

    // 15 & 18: Provider HTTP 5xx — verify exactly 1 attempt
    let count5xx = 0;
    const h5xx = createExplorePhotoPostHandler({
      env: TEST_ENV,
      limiterState: createExploreLimiterState(),
      disableCache: true,
      client: {
        chat: {
          completions: {
            create: async () => {
              count5xx++;
              throw new Groq.InternalServerError(503, {}, "Overloaded", new Headers());
            },
          },
        },
      },
    });
    const res5xx = await h5xx(makeJsonPostRequest(createValidPayload()));
    assert.equal(res5xx.status, 503);
    assert.equal((await res5xx.json()).code, "PROVIDER_UNAVAILABLE");
    assert.equal(count5xx, 1);

    // 16: Timeout handling on hung provider call
    const hTimeout = createExplorePhotoPostHandler({
      env: TEST_ENV,
      limiterState: createExploreLimiterState(),
      disableCache: true,
      timeoutMs: 35,
      client: {
        chat: {
          completions: {
            create: async () =>
              new Promise((resolve) =>
                setTimeout(
                  () =>
                    resolve({
                      choices: [{ message: { content: createValidMockCategoriesJson() } }],
                    }),
                  200
                )
              ),
          },
        },
      },
    });
    const resTimeout = await hTimeout(makeJsonPostRequest(createValidPayload()));
    assert.equal(resTimeout.status, 504);
    assert.equal((await resTimeout.json()).code, "GATEWAY_TIMEOUT");

    // 18: SDK client configured explicitly with maxRetries === 0
    const sdkClient = createGroqVisionSdkClient("gsk_local_check_only", 10000);
    assert.equal(sdkClient.maxRetries, 0);
  });

  it("17. Enforces per-IP rate limiting, duplicate in-flight lock, and short-TTL identical-photo cache", async () => {
    let providerCalls = 0;
    const limiterState = createExploreLimiterState({ maxRequestsPerWindow: 2 });

    const handler = createExplorePhotoPostHandler({
      env: TEST_ENV,
      limiterState,
      client: {
        chat: {
          completions: {
            create: async () => {
              providerCalls++;
              return {
                choices: [{ message: { content: createValidMockCategoriesJson() } }],
              };
            },
          },
        },
      },
    });

    // Request 1 & identical Request 2 (cache avoids 2nd Groq hit cleanly while counting window)
    const r1 = await handler(
      makeJsonPostRequest(createValidPayload(), { "x-forwarded-for": "10.0.0.42" })
    );
    assert.equal(r1.status, 200);
    const r2 = await handler(
      makeJsonPostRequest(createValidPayload(), { "x-forwarded-for": "10.0.0.42" })
    );
    assert.equal(r2.status, 200);
    assert.equal(providerCalls, 1);

    // Request 3 exceeds maxRequestsPerWindow=2 -> 429 RATE_LIMITED with Retry-After
    const r3 = await handler(
      makeJsonPostRequest(createValidPayload(), { "x-forwarded-for": "10.0.0.42" })
    );
    const r3Json = await r3.json();
    assert.equal(r3.status, 429);
    assert.equal(r3Json.code, "RATE_LIMITED");
    assert.ok(r3Json.retryAfterSeconds >= 1);

    // Concurrent duplicate in-flight lock (409 DUPLICATE_IN_FLIGHT)
    let releaseDeferred;
    const slowLimiter = createExploreLimiterState({ maxRequestsPerWindow: 5 });
    const hConcurrent = createExplorePhotoPostHandler({
      env: TEST_ENV,
      limiterState: slowLimiter,
      disableCache: true,
      client: {
        chat: {
          completions: {
            create: () =>
              new Promise((resolve) => {
                releaseDeferred = () =>
                  resolve({
                    choices: [{ message: { content: createValidMockCategoriesJson() } }],
                  });
              }),
          },
        },
      },
    });

    const payloadSame = createValidPayload();
    const firstPending = hConcurrent(
      makeJsonPostRequest(payloadSame, { "x-forwarded-for": "10.0.0.99" })
    );
    // Allow first request to reach awaited mocked client
    await new Promise((r) => setTimeout(r, 15));
    const dupRes = await hConcurrent(
      makeJsonPostRequest(payloadSame, { "x-forwarded-for": "10.0.0.99" })
    );
    assert.equal(dupRes.status, 409);
    assert.equal((await dupRes.json()).code, "DUPLICATE_IN_FLIGHT");
    releaseDeferred();
    const firstDone = await firstPending;
    assert.equal(firstDone.status, 200);
  });

  it("19. Never logs base64 image payloads or API credentials across success and error states", async () => {
    const loggedMessages = [];
    const payload = createValidPayload();
    const sampleDataUrl = payload.optimizedImage.dataUrl;
    const base64Fragment = sampleDataUrl.split(",")[1];

    const logger = {
      info: (m) => loggedMessages.push(m),
      error: (m) => loggedMessages.push(m),
    };

    const handlerOk = createExplorePhotoPostHandler({
      env: TEST_ENV,
      limiterState: createExploreLimiterState(),
      logger,
      client: {
        chat: {
          completions: {
            create: async () => ({
              choices: [{ message: { content: createValidMockCategoriesJson() } }],
            }),
          },
        },
      },
    });
    assert.equal((await handlerOk(makeJsonPostRequest(payload))).status, 200);

    const handlerErr = createExplorePhotoPostHandler({
      env: TEST_ENV,
      limiterState: createExploreLimiterState(),
      logger,
      client: {
        chat: {
          completions: {
            create: async () => {
              throw new Error(
                `Simulated error containing ${sampleDataUrl} and ${TEST_ENV.GROQ_API_KEY}`
              );
            },
          },
        },
      },
    });
    assert.equal((await handlerErr(makeJsonPostRequest(payload))).status, 500);

    const joined = loggedMessages.join("\n");
    assert.equal(loggedMessages.length >= 2, true);
    assert.equal(joined.includes(sampleDataUrl), false);
    assert.equal(joined.includes(base64Fragment), false);
    assert.equal(joined.includes(TEST_ENV.GROQ_API_KEY), false);
    assert.match(joined, /\[REDACTED_IMAGE_DATA_URL\]/);
    assert.match(joined, /\[REDACTED_API_KEY\]/);
  });

  it("20. Preserves existing AI Mentor text model and system prompt behavior untouched", () => {
    assert.equal(DEFAULT_GROQ_MODEL, "openai/gpt-oss-20b");
    assert.equal(typeof isGroqConfigured, "function");
    assert.match(PHOTOGRAPHY_MENTOR_SYSTEM_INSTRUCTION, /ShutterWise Mentor/);
    const rate = checkRateLimit("test-mentor-regression-ip");
    assert.equal(rate.success, true);
  });
});
