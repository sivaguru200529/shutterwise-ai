import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

import { GENRE_ASSET_MANIFEST, getGenreAssetBySlug } from "../src/data/photography/asset-manifest.ts";
import {
  PHOTOGRAPHY_GENRE_LESSONS,
  getAllGenreLessons,
  getGenreLessonBySlug,
  getAdjacentGenres,
} from "../src/data/photography/genres.ts";
import {
  PHOTOGRAPHY_COMPOSITION_LESSONS,
  getAllCompositionLessons,
  getCompositionLessonBySlug,
  getAdjacentComposition,
} from "../src/data/photography/composition.ts";
import {
  FOCUS_TECHNIQUE_LESSONS,
  getAllFocusTechniques,
  getFocusTechniqueBySlug,
} from "../src/data/photography/focus.ts";
import {
  PHASE5_QUIZ_QUESTIONS,
  getPhase5QuizQuestions,
} from "../src/data/photography/quiz-phase5.ts";
import { PHOTOGRAPHY_VISUAL_ASSETS } from "../src/data/photography/visual-assets.ts";
import {
  PHASE5_LESSONS_STORAGE_KEY,
  QUIZ_SCORES_STORAGE_KEY,
  getPhase5CompletedLessons,
  togglePhase5LessonCompleted,
  getQuizScoresMap,
  saveQuizScore,
  clearQuizScores,
} from "../src/lib/progress.ts";

const PUBLIC_ROOT = path.resolve(process.cwd(), "public");

function assertPublicAssetExists(publicUrlPath, contextLabel) {
  assert.ok(publicUrlPath.startsWith("/"), `${contextLabel}: path must start with '/'`);
  const rel = publicUrlPath.slice(1);
  const fullPath = path.join(PUBLIC_ROOT, rel);
  assert.ok(fs.existsSync(fullPath), `${contextLabel}: missing local file at ${fullPath}`);
  const stat = fs.statSync(fullPath);
  assert.ok(stat.size > 10_000, `${contextLabel}: image file unexpectedly small (${stat.size} bytes)`);
}

describe("Phase 5 — Genre Assets, Curriculum, Focus, Quiz & Progress", () => {
  it("verifies all 8 genre attribution entries point to real non-trivial local JPG images", () => {
    assert.equal(GENRE_ASSET_MANIFEST.length, 8);
    for (const entry of GENRE_ASSET_MANIFEST) {
      assertPublicAssetExists(entry.publicPath, `Asset manifest [${entry.genreSlug}]`);
      assert.ok(entry.license.trim().length > 0);
      assert.ok(entry.width > entry.height, `${entry.genreSlug} should be landscape oriented`);
      assert.ok(getGenreAssetBySlug(entry.genreSlug));
    }
  });

  it("verifies focal-length-perspective-compression slide asset is registered and backed on disk", () => {
    const compressionAsset = PHOTOGRAPHY_VISUAL_ASSETS.find(
      (a) => a.id === "focal-length-perspective-compression"
    );
    assert.ok(compressionAsset, "focal-length-perspective-compression asset must be registered");
    assertPublicAssetExists(
      `/images/photography/${compressionAsset.canonicalFilename}`,
      "focal-length compression slide"
    );
  });

  it("provides all 8 complete Photography Genre lessons with valid local images and adjacency navigation", () => {
    const expectedSlugs = [
      "portrait-photography",
      "landscape-photography",
      "street-photography",
      "wildlife-photography",
      "macro-photography",
      "architecture-photography",
      "sports-photography",
      "food-photography",
    ];

    const lessons = getAllGenreLessons();
    assert.equal(lessons.length, 8);
    assert.equal(PHOTOGRAPHY_GENRE_LESSONS.length, 8);
    assert.deepEqual(
      lessons.map((l) => l.slug),
      expectedSlugs
    );

    for (const lesson of lessons) {
      assertPublicAssetExists(lesson.primaryImagePath, `Genre [${lesson.slug}]`);
      assert.ok(lesson.environmentSettings.length >= 2, `${lesson.slug} needs environment variations`);
      assert.ok(lesson.equipmentConsiderations.length >= 2);
      assert.ok(lesson.lightingConsiderations.length >= 2);
      assert.ok(lesson.compositionConsiderations.length >= 2);
      assert.ok(lesson.commonMistakes.length >= 2);
      assert.ok(lesson.practicalExercise.steps.length >= 2);
      assert.ok(lesson.suggestedAiPrompts.length >= 2);
      assert.equal(getGenreLessonBySlug(lesson.slug)?.title, lesson.title);
    }

    const firstAdj = getAdjacentGenres("portrait-photography");
    assert.equal(firstAdj.prev, null);
    assert.equal(firstAdj.next?.slug, "landscape-photography");

    const lastAdj = getAdjacentGenres("food-photography");
    assert.equal(lastAdj.next, null);
    assert.equal(lastAdj.prev?.slug, "sports-photography");
  });

  it("provides all 8 complete Composition lessons with valid visual examples and overlay configs", () => {
    const expectedComp = [
      "rule-of-thirds",
      "leading-lines",
      "symmetry-and-patterns",
      "framing",
      "negative-space",
      "golden-ratio",
      "foreground-and-background",
      "visual-balance",
    ];

    const lessons = getAllCompositionLessons();
    assert.equal(lessons.length, 8);
    assert.equal(PHOTOGRAPHY_COMPOSITION_LESSONS.length, 8);
    assert.deepEqual(
      lessons.map((c) => c.slug),
      expectedComp
    );

    for (const comp of lessons) {
      assertPublicAssetExists(comp.visualExample.imageSrc, `Composition [${comp.slug}]`);
      assert.ok(comp.conceptExplanation.length > 40);
      assert.ok(comp.whyItWorks.length > 30);
      assert.ok(comp.whenToUse.length >= 2);
      assert.ok(comp.commonMistakes.length >= 2);
      assert.ok(comp.practicalAssignment.instructions.length >= 2);
      assert.equal(getCompositionLessonBySlug(comp.slug)?.slug, comp.slug);
    }

    const midAdj = getAdjacentComposition("leading-lines");
    assert.equal(midAdj.prev?.slug, "rule-of-thirds");
    assert.equal(midAdj.next?.slug, "symmetry-and-patterns");
  });

  it("provides all 7 Focus & Camera Technique topics with valid visual examples", () => {
    const expectedFocus = [
      "single-autofocus",
      "continuous-autofocus",
      "manual-focus",
      "focus-points-and-area",
      "subject-tracking",
      "depth-of-field-control",
      "background-separation",
    ];

    const techniques = getAllFocusTechniques();
    assert.equal(techniques.length, 7);
    assert.equal(FOCUS_TECHNIQUE_LESSONS.length, 7);
    assert.deepEqual(
      techniques.map((t) => t.slug),
      expectedFocus
    );

    for (const tech of techniques) {
      assert.ok(tech.idealUseCases.length >= 2);
      assert.ok(tech.suggestedAiPrompt.length > 10);
      if (tech.visualExample) {
        assertPublicAssetExists(tech.visualExample.imageSrc, `Focus [${tech.slug}]`);
      }
      assert.equal(getFocusTechniqueBySlug(tech.slug)?.title, tech.title);
    }
  });

  it("validates Phase 5 quiz question integrity, category filters, answer bounds, and visual assets", () => {
    assert.equal(PHASE5_QUIZ_QUESTIONS.length, 15);
    assert.equal(getPhase5QuizQuestions("all").length, 15);
    assert.equal(getPhase5QuizQuestions("genre").length, 5);
    assert.equal(getPhase5QuizQuestions("composition").length, 5);
    assert.equal(getPhase5QuizQuestions("focus").length, 5);

    for (const q of PHASE5_QUIZ_QUESTIONS) {
      assert.ok(q.options.length === 4, `${q.id} should have 4 options`);
      assert.ok(
        q.correctIndex >= 0 && q.correctIndex < q.options.length,
        `${q.id} correctIndex out of range`
      );
      assert.ok(q.explanation.length > 25);
      if (q.imageSrc) {
        assertPublicAssetExists(q.imageSrc, `Quiz question [${q.id}]`);
      }
    }
  });

  it("persists completed lessons and keeps highest quiz scores cleanly with malformed JSON protection", () => {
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
      // Malformed storage guard
      store.set(PHASE5_LESSONS_STORAGE_KEY, "{broken json");
      assert.deepEqual(getPhase5CompletedLessons(), []);

      store.set(QUIZ_SCORES_STORAGE_KEY, "not-an-object");
      assert.deepEqual(getQuizScoresMap(), {});

      // Toggle lesson completion on and off
      const firstToggle = togglePhase5LessonCompleted("genre:portrait-photography");
      assert.equal(firstToggle.completed, true);
      assert.deepEqual(getPhase5CompletedLessons(), ["genre:portrait-photography"]);

      const secondToggle = togglePhase5LessonCompleted("genre:portrait-photography");
      assert.equal(secondToggle.completed, false);
      assert.deepEqual(getPhase5CompletedLessons(), []);

      // Quiz score persistence preserves peak percentage across lower retry
      saveQuizScore({
        quizId: "phase5-all",
        title: "Phase 5 Complete Assessment",
        score: 14,
        total: 15,
        percentage: 93,
        completedAt: 1000,
      });
      assert.equal(getQuizScoresMap()["phase5-all"].percentage, 93);

      saveQuizScore({
        quizId: "phase5-all",
        title: "Phase 5 Complete Assessment",
        score: 10,
        total: 15,
        percentage: 67,
        completedAt: 2000,
      });
      assert.equal(getQuizScoresMap()["phase5-all"].percentage, 93);

      clearQuizScores();
      assert.deepEqual(getQuizScoresMap(), {});
    } finally {
      globalThis.window = prevWindow;
    }
  });
});
