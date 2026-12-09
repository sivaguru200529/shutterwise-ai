import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

import {
  LIGHT_PROPERTIES,
  HARD_VS_SOFT_SUMMARY,
  LIGHT_DIRECTIONS,
} from "../src/data/lighting/fundamentals.ts";
import {
  NATURAL_LIGHT_LESSONS,
  NATURAL_LIGHT_EXERCISE,
  ARTIFICIAL_LIGHT_ITEMS,
  LIGHT_MODIFIER_COMPARISONS,
} from "../src/data/lighting/natural-artificial.ts";
import {
  DEFAULT_SIMULATOR_STATE,
  SIMULATOR_CONCEPTUAL_DISCLAIMER,
  analyzeLightingSetup,
  getDirectionDegrees,
} from "../src/data/lighting/simulator-engine.ts";
import {
  PORTRAIT_BEGINNER_STEPS,
  PORTRAIT_ONE_LIGHT_SETUPS,
  PORTRAIT_MULTI_LIGHT_ROLES,
  GENRE_LIGHTING_GUIDES,
  KELVIN_PRESETS,
  WHITE_BALANCE_MODES,
  evaluateKelvinColorTemperature,
  FLASH_CONCEPT_LESSONS,
  FLASH_PRACTICAL_EXAMPLES,
} from "../src/data/lighting/portrait-genres-flash-wb.ts";
import { LIGHTING_CHALLENGES } from "../src/data/lighting/challenges.ts";
import {
  LIGHTING_QUIZ_QUESTIONS,
  LIGHTING_CATEGORY_LABELS,
  getLightingQuizQuestions,
  evaluateLightingQuizAttempt,
  calculateLightingQuizSummary,
} from "../src/data/lighting/quiz-phase6.ts";
import {
  LEGACY_LESSONS_STORAGE_KEY,
  PHASE6_LESSONS_STORAGE_KEY,
  PHASE6_CHECKLISTS_STORAGE_KEY,
  QUIZ_SCORES_STORAGE_KEY,
  PHASE6_TOTAL_LESSONS,
  PHASE6_TOTAL_CHALLENGES,
  PHASE6_TOTAL_TRACK_ITEMS,
  getPhase5CompletedLessons,
  togglePhase5LessonCompleted,
  getPhase6CompletedItems,
  togglePhase6ItemCompleted,
  toggleChallengeChecklistStep,
  getChallengeChecklistMap,
  saveQuizScore,
  getQuizScoresMap,
  getPhase6ProgressSummary,
  clearQuizScores,
} from "../src/lib/progress.ts";

const PUBLIC_ROOT = path.resolve(process.cwd(), "public");

function assertPublicAssetExists(publicUrlPath, contextLabel) {
  assert.ok(publicUrlPath.startsWith("/"), `${contextLabel}: expected '/' prefix`);
  const rel = publicUrlPath.slice(1);
  const fullPath = path.join(PUBLIC_ROOT, rel);
  assert.ok(fs.existsSync(fullPath), `${contextLabel}: file not found at ${fullPath}`);
  const stat = fs.statSync(fullPath);
  assert.ok(stat.size > 10_000, `${contextLabel}: image unexpectedly tiny (${stat.size} bytes)`);
}

describe("Phase 6 — Lighting Mastery Curriculum, Simulator, Quiz & Progress", () => {
  it("provides all 6 properties of light, hard vs soft comparison images, and all 10 lighting directions with verified assets", () => {
    assert.deepEqual(
      LIGHT_PROPERTIES.map((p) => p.id),
      ["intensity", "direction", "quality", "color", "distance", "falloff"]
    );
    for (const p of LIGHT_PROPERTIES) {
      assert.ok(p.simpleExplanation.length > 20);
      assert.ok(p.whyItMatters.length > 20);
      assert.ok(p.practicalExample.length > 15);
      assert.ok(p.commonMistake.length > 15);
      assert.ok(p.howToImprove.length > 15);
    }

    assertPublicAssetExists(HARD_VS_SOFT_SUMMARY.hardImage.src, "Hard Light reference");
    assertPublicAssetExists(HARD_VS_SOFT_SUMMARY.softImage.src, "Soft Light reference");

    assert.deepEqual(
      LIGHT_DIRECTIONS.map((d) => d.id),
      [
        "front",
        "side",
        "split",
        "rembrandt",
        "loop",
        "butterfly",
        "backlighting",
        "rim",
        "top",
        "underlighting",
      ]
    );
    for (const dir of LIGHT_DIRECTIONS) {
      assertPublicAssetExists(dir.imageSrc, `Direction [${dir.id}]`);
      assert.ok(dir.visualCharacteristics.length >= 2);
      assert.ok(dir.shootingInstructions.length >= 2);
      assert.ok(dir.commonMistakes.length >= 1);
      assert.ok(typeof dir.diagram.lightAngleDeg === "number");
    }
  });

  it("provides all 5 natural light modules, 11 artificial gear entries, and 7 modifier comparisons with valid relative caveats", () => {
    assert.deepEqual(
      NATURAL_LIGHT_LESSONS.map((n) => n.id),
      ["golden-hour", "blue-hour", "midday-light", "overcast-lighting", "window-lighting"]
    );
    for (const nat of NATURAL_LIGHT_LESSONS) {
      assertPublicAssetExists(nat.imageSrc, `Natural light [${nat.id}]`);
      assert.ok(nat.characteristics.length >= 2);
      assert.ok(nat.controlTechniques.length >= 2);
    }
    assert.equal(NATURAL_LIGHT_EXERCISE.steps.length, 4);
    for (const card of NATURAL_LIGHT_EXERCISE.comparisonCards) {
      assertPublicAssetExists(card.src, `Natural exercise [${card.label}]`);
    }

    assert.equal(ARTIFICIAL_LIGHT_ITEMS.length, 11);
    for (const gear of ARTIFICIAL_LIGHT_ITEMS) {
      assert.ok(gear.whatItIs.length > 15);
      assert.ok(gear.howItWorks.length > 15);
      assert.ok(gear.advantages.length >= 1);
      assert.ok(gear.limitations.length >= 1);
    }

    assert.deepEqual(
      LIGHT_MODIFIER_COMPARISONS.map((m) => m.id),
      ["softbox", "umbrella", "reflector", "diffuser", "grid", "snoot", "beauty-dish"]
    );
    for (const mod of LIGHT_MODIFIER_COMPARISONS) {
      assert.ok(mod.relativeSizeAndPositionCaveat.length > 25);
      assert.ok(mod.beamSpreadDeg > 0);
    }
  });

  it("computes deterministic 2D lighting simulator analysis across distance falloff, reflector bounce, intensity bounds, and color temperature", () => {
    assert.ok(SIMULATOR_CONCEPTUAL_DISCLAIMER.toLowerCase().includes("conceptual"));
    assert.equal(getDirectionDegrees("front"), 0);
    assert.equal(getDirectionDegrees("back"), 180);
    assert.equal(getDirectionDegrees("side"), 90);

    const nearAnalysis = analyzeLightingSetup({
      ...DEFAULT_SIMULATOR_STATE,
      distance: "near",
      intensity: 100,
    });
    const farAnalysis = analyzeLightingSetup({
      ...DEFAULT_SIMULATOR_STATE,
      distance: "far",
      intensity: 100,
    });

    assert.ok(
      nearAnalysis.effectiveSubjectBrightnessPct > farAnalysis.effectiveSubjectBrightnessPct,
      "Near placement should yield stronger subject brightness than far at identical output"
    );

    // Intensity clamping boundaries
    const clampedHigh = analyzeLightingSetup({ ...DEFAULT_SIMULATOR_STATE, intensity: 250 });
    const exactMax = analyzeLightingSetup({ ...DEFAULT_SIMULATOR_STATE, intensity: 100 });
    assert.equal(clampedHigh.effectiveSubjectBrightnessPct, exactMax.effectiveSubjectBrightnessPct);

    // Reflector lift & contrast moderation
    const hardSideNoRef = analyzeLightingSetup({
      direction: "side",
      distance: "near",
      quality: "hard",
      intensity: 80,
      colorTemperature: "neutral",
      reflectorEnabled: false,
    });
    const hardSideWithRef = analyzeLightingSetup({
      direction: "side",
      distance: "near",
      quality: "hard",
      intensity: 80,
      colorTemperature: "neutral",
      reflectorEnabled: true,
    });

    assert.equal(hardSideNoRef.contrastLevel, "High Dramatic Contrast");
    assert.ok(hardSideWithRef.fillLiftPct > hardSideNoRef.fillLiftPct);
    assert.notEqual(hardSideWithRef.contrastLevel, "High Dramatic Contrast");

    // Color temperature tint verification
    const warmSim = analyzeLightingSetup({ ...DEFAULT_SIMULATOR_STATE, colorTemperature: "warm" });
    const coolSim = analyzeLightingSetup({ ...DEFAULT_SIMULATOR_STATE, colorTemperature: "cool" });
    assert.ok(warmSim.kelvinApproxLabel.includes("3,200K"));
    assert.ok(coolSim.kelvinApproxLabel.includes("7,500K"));
  });

  it("evaluates Kelvin temperature scales cleanly and includes complete portrait, genre, and flash lessons", () => {
    assert.equal(KELVIN_PRESETS.length, 5);
    assert.equal(WHITE_BALANCE_MODES.length, 7);

    const candle = evaluateKelvinColorTemperature(1800);
    const noon = evaluateKelvinColorTemperature(5500);
    const shade = evaluateKelvinColorTemperature(7500);
    const clampedLow = evaluateKelvinColorTemperature(300);

    assert.equal(candle.lightCategory, "Very Warm Candle/Amber");
    assert.equal(noon.lightCategory, "Neutral Daylight");
    assert.equal(shade.lightCategory, "Deep Cool Shade");
    assert.equal(clampedLow.kelvin, 1800);

    assert.equal(PORTRAIT_BEGINNER_STEPS.length, 5);
    assert.equal(PORTRAIT_ONE_LIGHT_SETUPS.length, 5);
    assert.equal(PORTRAIT_MULTI_LIGHT_ROLES.length, 5);
    for (const s of PORTRAIT_ONE_LIGHT_SETUPS) {
      if (s.imageSrc) assertPublicAssetExists(s.imageSrc, `Portrait [${s.id}]`);
    }

    assert.equal(GENRE_LIGHTING_GUIDES.length, 8);
    for (const g of GENRE_LIGHTING_GUIDES) {
      assert.ok(g.phase5Href.startsWith("/learn/genres/"));
      assertPublicAssetExists(g.sampleImageSrc, `Genre lighting [${g.genreSlug}]`);
    }

    assert.equal(FLASH_CONCEPT_LESSONS.length, 6);
    assert.equal(FLASH_PRACTICAL_EXAMPLES.length, 4);
  });

  it("validates 18 unambiguous Phase 6 quiz questions across all 9 categories and computes exact category breakdown", () => {
    assert.equal(LIGHTING_QUIZ_QUESTIONS.length, 18);
    assert.equal(Object.keys(LIGHTING_CATEGORY_LABELS).length, 9);

    for (const category of Object.keys(LIGHTING_CATEGORY_LABELS)) {
      const catQuestions = getLightingQuizQuestions(category);
      assert.equal(catQuestions.length, 2, `Category ${category} should have 2 questions`);
    }

    for (const q of LIGHTING_QUIZ_QUESTIONS) {
      assert.equal(q.options.length, 4);
      assert.ok(q.correctIndex >= 0 && q.correctIndex < q.options.length);
      assert.ok(q.explanation.length > 25);
      assert.ok(q.relatedRoute.startsWith("/learn/lighting"));
      if (q.imageSrc) {
        assertPublicAssetExists(q.imageSrc, `Quiz [${q.id}]`);
      }
    }

    // Score calculation & category breakdown unit verification
    const subset = getLightingQuizQuestions("flash-photography"); // 2 questions
    const q1 = subset[0];
    const q2 = subset[1];
    const att1 = evaluateLightingQuizAttempt(q1, q1.correctIndex); // right
    const wrongIdx = (q2.correctIndex + 1) % 4;
    const att2 = evaluateLightingQuizAttempt(q2, wrongIdx); // wrong

    const summary = calculateLightingQuizSummary([att1, att2], subset.length);
    assert.equal(summary.totalQuestions, 2);
    assert.equal(summary.correctCount, 1);
    assert.equal(summary.percentage, 50);
    assert.equal(summary.incorrectAttempts.length, 1);
    assert.equal(summary.categoryBreakdown.length, 1);
    assert.equal(summary.categoryBreakdown[0].category, "flash-photography");
    assert.equal(summary.categoryBreakdown[0].percentage, 50);
  });

  it("provides 8 lighting challenges and persists Phase 6 progress safely without breaking Phase 4 or Phase 5 storage", () => {
    assert.equal(LIGHTING_CHALLENGES.length, 8);
    for (const c of LIGHTING_CHALLENGES) {
      assert.ok(c.id.startsWith("challenge:"));
      assert.ok(c.steps.length >= 3);
      assert.ok(c.selfAssessmentChecklist.length >= 2);
    }

    const store = new Map();
    const prevWindow = globalThis.window;

    globalThis.window = {
      localStorage: {
        getItem: (k) => (store.has(k) ? store.get(k) : null),
        setItem: (k, v) => store.set(k, String(v)),
        removeItem: (k) => store.delete(k),
      },
      dispatchEvent: () => true,
    };

    try {
      // Seed Phase 3 and Phase 5 keys to ensure complete isolation
      store.set(LEGACY_LESSONS_STORAGE_KEY, JSON.stringify(["iso", "aperture"]));
      togglePhase5LessonCompleted("genre:portrait-photography");
      assert.deepEqual(getPhase5CompletedLessons(), ["genre:portrait-photography"]);

      // Malformed JSON resilience in Phase 6 storage
      store.set(PHASE6_LESSONS_STORAGE_KEY, "{invalid json");
      store.set(PHASE6_CHECKLISTS_STORAGE_KEY, "[]");
      assert.deepEqual(getPhase6CompletedItems(), []);
      assert.deepEqual(getChallengeChecklistMap(), {});

      // Duplicate entry deduplication guarantee
      store.set(
        PHASE6_LESSONS_STORAGE_KEY,
        JSON.stringify(["lighting:fundamentals", "lighting:fundamentals", "challenge:window-portrait"])
      );
      assert.deepEqual(getPhase6CompletedItems(), [
        "lighting:fundamentals",
        "challenge:window-portrait",
      ]);

      // Toggle off & back on
      const offRes = togglePhase6ItemCompleted("lighting:fundamentals");
      assert.equal(offRes.completed, false);
      const onRes = togglePhase6ItemCompleted("lighting:fundamentals");
      assert.equal(onRes.completed, true);

      // Checklist persistence
      const checked = toggleChallengeChecklistStep("challenge:window-portrait", 0);
      assert.deepEqual(checked, [0]);
      toggleChallengeChecklistStep("challenge:window-portrait", 2);
      assert.deepEqual(getChallengeChecklistMap()["challenge:window-portrait"], [0, 2]);

      // Quiz attempts & best score preservation
      saveQuizScore({
        quizId: "phase6-all",
        title: "Phase 6 Complete Lighting Quiz",
        score: 16,
        total: 18,
        percentage: 89,
        completedAt: 1000,
      });
      saveQuizScore({
        quizId: "phase6-all",
        title: "Phase 6 Complete Lighting Quiz",
        score: 12,
        total: 18,
        percentage: 67,
        completedAt: 2000,
      });

      const scoreRec = getQuizScoresMap()["phase6-all"];
      assert.equal(scoreRec.percentage, 89);
      assert.equal(scoreRec.attempts, 2);

      // Verify Phase 6 tracks 9 modules + 8 challenges = 17 items cleanly
      assert.equal(PHASE6_TOTAL_LESSONS, 9);
      assert.equal(PHASE6_TOTAL_CHALLENGES, 8);
      assert.equal(PHASE6_TOTAL_TRACK_ITEMS, 17);

      // Summary calculation
      const p6Summary = getPhase6ProgressSummary();
      assert.equal(p6Summary.completedLessons, 1);
      assert.equal(p6Summary.completedChallenges, 1);
      assert.equal(p6Summary.totalCompleted, 2);
      assert.equal(p6Summary.totalItems, 17);
      assert.equal(p6Summary.bestQuizPct, 89);
      assert.equal(p6Summary.quizAttempts, 2);

      // Confirm quiz scores are stored separately from module/challenge completion key
      assert.ok(store.has(QUIZ_SCORES_STORAGE_KEY));
      assert.ok(!store.get(PHASE6_LESSONS_STORAGE_KEY).includes("phase6-all"));

      // Confirm Phase 5 & legacy progress remain untouched!
      assert.deepEqual(getPhase5CompletedLessons(), ["genre:portrait-photography"]);
      assert.deepEqual(JSON.parse(store.get(LEGACY_LESSONS_STORAGE_KEY)), ["iso", "aperture"]);

      clearQuizScores();
      assert.deepEqual(getQuizScoresMap(), {});
    } finally {
      globalThis.window = prevWindow;
    }
  });
});
