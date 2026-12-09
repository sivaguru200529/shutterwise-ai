import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { Buffer } from "node:buffer";
import { register } from "node:module";

// Resolve extensionless TypeScript imports inside src/lib cleanly under Node test runner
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

const {
  buildExplorePhotoRequestBody,
  requestExplorePhotoAnalysis,
  validateExplorePhotoResponseBody,
  ExploreClientRequestError,
} = await import("../src/lib/explore-client.ts");
const {
  EXPLORE_CATEGORY_LIST,
  INITIAL_EXPLORE_WORKSPACE_STATE,
  canTriggerExploreAnalysis,
  exploreWorkspaceReducer,
  runExplicitPhotoExploration,
} = await import("../src/lib/explore-state.ts");
const { createExplorePhotoPostHandler } = await import(
  "../src/lib/explore-route-handler.ts"
);
const { createExploreLimiterState } = await import(
  "../src/lib/explore-rate-limiter.ts"
);

function createSampleJpegDataUrl(fillByte = 0x22) {
  const bytes = new Uint8Array(48);
  bytes[0] = 0xff;
  bytes[1] = 0xd8;
  bytes[2] = 0xff;
  bytes[3] = 0xe0;
  for (let i = 4; i < 46; i++) bytes[i] = fillByte;
  bytes[46] = 0xff;
  bytes[47] = 0xd9;
  return `data:image/jpeg;base64,${Buffer.from(bytes).toString("base64")}`;
}

function createZeroHistogram() {
  const bins = new Array(256).fill(0);
  bins[128] = 10000;
  return {
    red: bins,
    green: [...bins],
    blue: [...bins],
    luminance: [...bins],
    maxChannelCount: 10000,
    maxLuminanceCount: 10000,
    analyzedOpaquePixels: 10000,
  };
}

function createMockLocalSession(fileName = "portrait-demo.jpg", fillByte = 0x22) {
  return {
    fileName,
    fileSizeBytes: 512_000,
    mimeType: "image/jpeg",
    previewObjectUrl: `blob:https://localhost/${fileName}`,
    exif: {
      make: "DemoCam",
      model: "Mark II",
      lensModel: "50mm f/1.8",
      focalLength: "50 mm",
      aperture: "f/2.8",
      shutterSpeed: "1/250 s",
      iso: "ISO 200",
      exposureCompensation: "0.0 EV",
      captureDate: "2026-10-12 09:30",
      exifDimensions: "4000 × 2667 px",
      hasAnyExif: true,
      rawNumbers: {
        focalLengthMm: 50,
        focalLength35mmEq: 50,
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
      totalSampledPixels: 273280,
      opaquePixelCount: 273280,
      transparentPixelCount: 0,
      transparentPixelPct: 0,
      meanLuminance: 121.4,
      shadowDistributionPct: 22.0,
      midtoneDistributionPct: 58.0,
      highlightDistributionPct: 20.0,
      nearBlackPixelPct: 1.5,
      nearWhitePixelPct: 0.8,
      histogram: createZeroHistogram(),
      edgeContrastHeuristic: {
        score: 45,
        label: "Moderate Edge Contrast",
        disclaimer: "Edge contrast heuristic note.",
      },
      pixelMeasurementNote: "8-bit sRGB pixel note.",
    },
    optimizedAiImage: {
      dataUrl: createSampleJpegDataUrl(fillByte),
      mimeType: "image/jpeg",
      width: 1280,
      height: 853,
      byteSize: 48,
      qualityUsed: 0.85,
      strippedMetadata: true,
    },
  };
}

function makeMockCategory(title) {
  return {
    title,
    summary: `${title} neutral educational summary describing visible aesthetics without judgment.`,
    observations: [
      {
        visibleObservation: "Midtone pixels carry balanced tonal separation across subject contours.",
        interpretation: "Soft directional light likely wraps smoothly from one side.",
        kind: "interpretation",
        confidence: "moderate",
      },
    ],
    technicalExplanation: `${title} technical context grounded in verified EXIF and pixel data.`,
    concepts: [
      {
        name: `${title} Principle`,
        meaning: "Foundational photography relationship governing visual depth.",
        appearanceInPhoto: "Observed in gradual tone transitions.",
        whyItMatters: "Helps learners understand light and framing choices intentionally.",
      },
    ],
    learningTakeaway: `Notice how ${title.toLowerCase()} supports visual mood without rigid rules.`,
    uncertainties: [
      "Off-camera modifiers and exact colour-profile processing cannot be verified from this JPEG preview.",
    ],
  };
}

function createValidApiResponsePayload() {
  return {
    model: "qwen/qwen3.8-27b",
    analyzedAt: "2026-12-09T10:00:00.000Z",
    singleRequestConsolidated: true,
    privacyDisclosure:
      "Only your locally resized, EXIF-stripped JPEG copy and non-identifying tonal telemetry were sent transiently to Groq.",
    categories: {
      exposureLight: makeMockCategory("Exposure & Light"),
      cameraScience: makeMockCategory("Camera Science"),
      composition: makeMockCategory("Composition"),
      lighting: makeMockCategory("Lighting"),
      colourTone: makeMockCategory("Colour & Tone"),
      photographyConcepts: makeMockCategory("Photography Concepts"),
    },
  };
}

describe("Explore This Photograph — Milestone 4 Client Integration & State Machine (Mocked)", () => {
  it("builds valid request bodies accepted end-to-end by backend validator and mocked route handler", async () => {
    const session = createMockLocalSession();
    const requestPayload = buildExplorePhotoRequestBody(session);
    let backendCalls = 0;

    const handler = createExplorePhotoPostHandler({
      env: {
        GROQ_API_KEY: "gsk_mocked_only_for_unit_test_never_network",
        GROQ_VISION_MODEL: "qwen/qwen3.8-27b",
      },
      limiterState: createExploreLimiterState(),
      client: {
        chat: {
          completions: {
            create: async () => {
              backendCalls++;
              return {
                choices: [
                  {
                    message: {
                      content: JSON.stringify(createValidApiResponsePayload().categories),
                    },
                  },
                ],
              };
            },
          },
        },
      },
    });

    const result = await requestExplorePhotoAnalysis(session, {
      fetchImpl: async (_url, init) => handler(new Request("http://127.0.0.1/api/explore-photo", init)),
    });

    assert.equal(backendCalls, 1);
    assert.equal(requestPayload.optimizedImage.strippedMetadata, true);
    assert.equal(result.singleRequestConsolidated, true);
    assert.equal(Object.keys(result.categories).length, 6);
  });

  it("maps HTTP errors (400, 413, 415, 429, 502, 503, 504), invalid responses, and network errors cleanly with 0 retries", async () => {
    const session = createMockLocalSession();
    const cases = [
      { status: 400, body: { error: "Bad data", code: "INVALID_REQUEST" }, expectedKind: "INVALID_REQUEST", retryable: true },
      { status: 413, body: { error: "Too large", code: "PAYLOAD_TOO_LARGE" }, expectedKind: "PAYLOAD_TOO_LARGE", retryable: false },
      { status: 415, body: { error: "Bad mime", code: "UNSUPPORTED_MEDIA_TYPE" }, expectedKind: "UNSUPPORTED_MEDIA_TYPE", retryable: false },
      { status: 429, body: { error: "Slow down", code: "RATE_LIMITED", retryAfterSeconds: 42 }, expectedKind: "RATE_LIMITED", retryable: true },
      { status: 502, body: { error: "Auth error", code: "PROVIDER_AUTH_ERROR" }, expectedKind: "PROVIDER_AUTH_ERROR", retryable: false },
      { status: 502, body: { error: "Bad JSON", code: "INVALID_AI_RESPONSE" }, expectedKind: "INVALID_AI_RESPONSE", retryable: true },
      { status: 503, body: { error: "No key", code: "CONFIG_MISSING" }, expectedKind: "CONFIG_MISSING", retryable: false },
      { status: 503, body: { error: "Overload", code: "PROVIDER_UNAVAILABLE" }, expectedKind: "PROVIDER_UNAVAILABLE", retryable: true },
      { status: 504, body: { error: "Timeout", code: "GATEWAY_TIMEOUT" }, expectedKind: "GATEWAY_TIMEOUT", retryable: true },
    ];

    for (const c of cases) {
      let fetchCalls = 0;
      await assert.rejects(
        () =>
          requestExplorePhotoAnalysis(session, {
            fetchImpl: async () => {
              fetchCalls++;
              return new Response(JSON.stringify(c.body), {
                status: c.status,
                headers: { "content-type": "application/json" },
              });
            },
          }),
        (err) => {
          assert.ok(err instanceof ExploreClientRequestError);
          assert.equal(err.uiError.kind, c.expectedKind);
          assert.equal(err.uiError.statusCode, c.status);
          assert.equal(err.uiError.retryable, c.retryable);
          return true;
        }
      );
      assert.equal(fetchCalls, 1);
    }

    // Invalid schema inside HTTP 200 rejected strictly
    assert.throws(
      () => validateExplorePhotoResponseBody({ model: "qwen/qwen3.8-27b", categories: {} }),
      (err) => err instanceof ExploreClientRequestError && err.uiError.kind === "INVALID_AI_RESPONSE"
    );

    // Network failure caught with 0 automatic retries
    let netCalls = 0;
    await assert.rejects(
      () =>
        requestExplorePhotoAnalysis(session, {
          fetchImpl: async () => {
            netCalls++;
            throw new TypeError("Failed to fetch");
          },
        }),
      (err) => err instanceof ExploreClientRequestError && err.uiError.kind === "NETWORK_ERROR"
    );
    assert.equal(netCalls, 1);
  });

  it("enforces timeout handling and user cancellation via AbortController without false success", async () => {
    const session = createMockLocalSession();

    // Client timeout -> GATEWAY_TIMEOUT
    await assert.rejects(
      () =>
        requestExplorePhotoAnalysis(session, {
          timeoutMs: 25,
          fetchImpl: (_url, init) =>
            new Promise((_resolve, reject) => {
              init?.signal?.addEventListener("abort", () => {
                const err = new Error("Aborted");
                err.name = "AbortError";
                reject(err);
              });
            }),
        }),
      (err) => err instanceof ExploreClientRequestError && err.uiError.kind === "GATEWAY_TIMEOUT"
    );

    // Explicit caller AbortController cancellation -> CLIENT_ABORTED
    const callerAbort = new AbortController();
    const pending = requestExplorePhotoAnalysis(session, {
      signal: callerAbort.signal,
      fetchImpl: (_url, init) =>
        new Promise((_resolve, reject) => {
          init?.signal?.addEventListener("abort", () => {
            const err = new Error("Aborted by user");
            err.name = "AbortError";
            reject(err);
          });
        }),
    });
    callerAbort.abort();
    await assert.rejects(
      () => pending,
      (err) => err instanceof ExploreClientRequestError && err.uiError.kind === "CLIENT_ABORTED"
    );
  });

  it("enforces privacy disclosure gate, explicit trigger, single cached call, and zero calls across category switching", async () => {
    let state = INITIAL_EXPLORE_WORKSPACE_STATE;
    const dispatch = (action) => {
      state = exploreWorkspaceReducer(state, action);
    };
    let reqCounter = 0;
    let fetchCalls = 0;

    // 1. Uploading photograph does NOT trigger AI analysis automatically
    const session = createMockLocalSession();
    dispatch({ type: "SET_LOCAL_SESSION", session });
    assert.equal(state.aiStatus, "idle");
    assert.equal(state.aiResult, null);
    assert.equal(canTriggerExploreAnalysis(state), false); // Privacy disclosure not yet shown

    // 2. Rendering visible privacy disclosure unlocks explicit submission
    dispatch({ type: "MARK_PRIVACY_DISCLOSURE_SEEN" });
    assert.equal(canTriggerExploreAnalysis(state), true);

    // 3. Explicit submission dispatches 1 consolidated fetch; duplicate concurrent trigger blocked
    let resolveMockResponse;
    const slowFetch = async () => {
      fetchCalls++;
      return await new Promise((resolve) => {
        resolveMockResponse = () =>
          resolve(
            new Response(JSON.stringify(createValidApiResponsePayload()), {
              status: 200,
              headers: { "content-type": "application/json" },
            })
          );
      });
    };

    const ac = new AbortController();
    const firstRun = runExplicitPhotoExploration({
      getState: () => state,
      dispatch,
      nextRequestId: () => ++reqCounter,
      signal: ac.signal,
      fetchImpl: slowFetch,
    });

    assert.equal(state.aiStatus, "loading");
    assert.equal(canTriggerExploreAnalysis(state), false);

    // Duplicate attempt while loading must not fire fetch
    const duplicateRunOk = await runExplicitPhotoExploration({
      getState: () => state,
      dispatch,
      nextRequestId: () => ++reqCounter,
      signal: new AbortController().signal,
      fetchImpl: slowFetch,
    });
    assert.equal(duplicateRunOk, false);
    assert.equal(fetchCalls, 1);

    resolveMockResponse();
    assert.equal(await firstRun, true);
    assert.equal(state.aiStatus, "success");
    assert.ok(state.aiResult);

    // 4. Switching all 6 categories uses memory cache and makes 0 new API requests
    for (const cat of EXPLORE_CATEGORY_LIST) {
      dispatch({ type: "SELECT_CATEGORY", category: cat.key });
      assert.equal(state.activeCategory, cat.key);
      assert.ok(state.aiResult.categories[cat.key]);
    }
    assert.equal(fetchCalls, 1);

    // 5. Attempting analysis again on already-cached photograph stays blocked
    assert.equal(canTriggerExploreAnalysis(state), false);
    const repeatRunOk = await runExplicitPhotoExploration({
      getState: () => state,
      dispatch,
      nextRequestId: () => ++reqCounter,
      signal: new AbortController().signal,
      fetchImpl: slowFetch,
    });
    assert.equal(repeatRunOk, false);
    assert.equal(fetchCalls, 1);
  });

  it("preserves uploaded photo on error, prevents stale responses after photo replacement, and clears cleanly on reset", async () => {
    let state = INITIAL_EXPLORE_WORKSPACE_STATE;
    const dispatch = (action) => {
      state = exploreWorkspaceReducer(state, action);
    };
    let reqCounter = 0;

    // Upload Photo A + display privacy disclosure
    const photoA = createMockLocalSession("photo-a.jpg", 0x11);
    dispatch({ type: "SET_LOCAL_SESSION", session: photoA });
    dispatch({ type: "MARK_PRIVACY_DISCLOSURE_SEEN" });

    // Failed API response keeps Photo A local telemetry intact for manual retry
    await runExplicitPhotoExploration({
      getState: () => state,
      dispatch,
      nextRequestId: () => ++reqCounter,
      signal: new AbortController().signal,
      fetchImpl: async () =>
        new Response(JSON.stringify({ error: "Rate limited", code: "RATE_LIMITED" }), {
          status: 429,
        }),
    });
    assert.equal(state.aiStatus, "error");
    assert.equal(state.aiError?.kind, "RATE_LIMITED");
    assert.equal(state.session?.fileName, "photo-a.jpg");
    assert.ok(state.session?.metrics);

    // Stale in-flight response for Photo A rejected cleanly after replacing with Photo B
    let resolveStaleA;
    const staleAc = new AbortController();
    const staleRun = runExplicitPhotoExploration({
      getState: () => state,
      dispatch,
      nextRequestId: () => ++reqCounter,
      signal: staleAc.signal,
      fetchImpl: () =>
        new Promise((resolve) => {
          resolveStaleA = () =>
            resolve(
              new Response(JSON.stringify(createValidApiResponsePayload()), {
                status: 200,
              })
            );
        }),
    });
    assert.equal(state.aiStatus, "loading");

    // Replace photo while Photo A request is still in-flight
    const photoB = createMockLocalSession("photo-b.jpg", 0x33);
    dispatch({ type: "SET_LOCAL_SESSION", session: photoB });
    assert.equal(state.session?.fileName, "photo-b.jpg");
    assert.equal(state.aiStatus, "idle");
    assert.equal(state.aiResult, null);

    // Late response from Photo A resolves: must NOT overwrite Photo B's clean idle state
    resolveStaleA();
    await staleRun;
    assert.equal(state.session?.fileName, "photo-b.jpg");
    assert.equal(state.aiStatus, "idle");
    assert.equal(state.aiResult, null);

    // Reset clears everything cleanly
    dispatch({ type: "RESET_ALL" });
    assert.equal(state.session, null);
    assert.equal(state.aiResult, null);
    assert.equal(state.aiError, null);
    assert.equal(state.activeCategory, "exposureLight");
  });
});
