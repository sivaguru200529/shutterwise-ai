"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { QuizScoreRecord } from "@/types/photography";
import type { LightingQuizCategory } from "@/types/lighting";
import {
  LIGHTING_CATEGORY_LABELS,
  getLightingQuizQuestions,
  evaluateLightingQuizAttempt,
  calculateLightingQuizSummary,
  type LightingQuizAttempt,
} from "@/data/lighting/quiz-phase6";
import { SafePhotographyImage } from "@/components/photography/SafePhotographyImage";
import { getQuizScoresMap, saveQuizScore } from "@/lib/progress";

const CATEGORY_TABS: { id: LightingQuizCategory; label: string }[] = [
  { id: "all", label: "All Topics (18)" },
  { id: "lighting-fundamentals", label: "Fundamentals (2)" },
  { id: "hard-vs-soft", label: "Hard vs Soft (2)" },
  { id: "light-direction", label: "Direction (2)" },
  { id: "natural-lighting", label: "Natural Light (2)" },
  { id: "artificial-lighting", label: "Artificial Gear (2)" },
  { id: "light-modifiers", label: "Modifiers (2)" },
  { id: "portrait-lighting", label: "Portrait Setups (2)" },
  { id: "color-temperature", label: "Kelvin & WB (2)" },
  { id: "flash-photography", label: "Flash Sync (2)" },
];

function createPhase6QuizRecord(
  category: LightingQuizCategory,
  score: number,
  total: number
): QuizScoreRecord {
  const title =
    category === "all"
      ? "Phase 6 Complete Lighting Quiz"
      : `${LIGHTING_CATEGORY_LABELS[category]} Quiz`;

  return {
    quizId: `phase6-${category}`,
    title,
    score,
    total,
    percentage: Math.round((score / Math.max(1, total)) * 100),
    completedAt: Date.now(),
  };
}

export function InteractiveLightingQuiz() {
  const [selectedCategory, setSelectedCategory] = useState<LightingQuizCategory>("all");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [checkedCurrent, setCheckedCurrent] = useState(false);
  const [attempts, setAttempts] = useState<LightingQuizAttempt[]>([]);
  const [completedQuiz, setCompletedQuiz] = useState(false);
  const [savedBestPct, setSavedBestPct] = useState<number | null>(null);
  const [savedAttemptsCount, setSavedAttemptsCount] = useState<number>(0);

  const questions = getLightingQuizQuestions(selectedCategory);
  const activeQuestion = questions[currentIndex];

  useEffect(() => {
    const syncBest = () => {
      const scores = getQuizScoresMap();
      const record = scores[`phase6-${selectedCategory}`];
      setSavedBestPct(record ? record.percentage : null);
      setSavedAttemptsCount(record?.attempts ?? (record ? 1 : 0));
    };
    const frame = requestAnimationFrame(syncBest);
    return () => cancelAnimationFrame(frame);
  }, [selectedCategory, completedQuiz]);

  const resetForCategory = (nextCat: LightingQuizCategory) => {
    setSelectedCategory(nextCat);
    setCurrentIndex(0);
    setSelectedOption(null);
    setCheckedCurrent(false);
    setAttempts([]);
    setCompletedQuiz(false);
  };

  const handleCheck = () => {
    if (selectedOption === null || !activeQuestion || checkedCurrent) return;
    const attempt = evaluateLightingQuizAttempt(activeQuestion, selectedOption);
    setCheckedCurrent(true);
    setAttempts((prev) => [...prev, attempt]);
  };

  const handleAdvance = () => {
    if (!checkedCurrent) return;
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setCheckedCurrent(false);
      return;
    }

    const totalCorrect = attempts.filter((a) => a.isCorrect).length;
    saveQuizScore(createPhase6QuizRecord(selectedCategory, totalCorrect, questions.length));
    setCompletedQuiz(true);
  };

  const summary = calculateLightingQuizSummary(attempts, questions.length);
  const progressPct = Math.round(
    ((completedQuiz ? questions.length : currentIndex + (checkedCurrent ? 1 : 0)) /
      Math.max(1, questions.length)) *
      100
  );

  return (
    <div className="space-y-8">
      {/* Header Controls & Filter Bar */}
      <div className="rounded-2xl border border-neutral-800 bg-[#161619] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-neutral-400">
            <Link href="/learn" className="hover:text-neutral-200">
              Learning Hub
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/learn/lighting" className="hover:text-neutral-200">
              Lighting Mastery
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-white">Interactive Lighting Quiz</span>
          </nav>

          {savedBestPct !== null && (
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-mono font-semibold text-emerald-300">
              Best Score: {savedBestPct}% · Attempts: {savedAttemptsCount}
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORY_TABS.map((tab) => {
            const active = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => resetForCategory(tab.id)}
                className={`min-h-[38px] rounded-xl border px-3 py-1.5 text-xs font-medium transition-all ${
                  active
                    ? "border-amber-500 bg-amber-500 text-neutral-950 font-bold"
                    : "border-neutral-800 bg-[#121215] text-neutral-300 hover:border-neutral-600"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Quiz Card OR Summary */}
      {!completedQuiz && activeQuestion ? (
        <section
          aria-labelledby="lighting-quiz-q-title"
          className="rounded-2xl border border-neutral-800 bg-[#161619] p-6 sm:p-8 shadow-md space-y-6"
        >
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2.5">
                <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 font-mono font-semibold text-amber-300">
                  Question {currentIndex + 1} of {questions.length}
                </span>
                <span className="rounded-full border border-neutral-700 bg-neutral-900 px-2.5 py-0.5 font-mono text-neutral-300">
                  {LIGHTING_CATEGORY_LABELS[activeQuestion.category]}
                </span>
              </div>

              <span className="font-mono font-semibold text-emerald-400">
                Score: {summary.correctCount}/{attempts.length} answered
              </span>
            </div>

            <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-500 to-emerald-400 transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {activeQuestion.imageSrc && (
            <div className="max-w-3xl">
              <SafePhotographyImage
                key={activeQuestion.imageSrc}
                src={activeQuestion.imageSrc}
                alt={activeQuestion.imageAlt ?? "Lighting quiz reference photo"}
                caption={activeQuestion.imageCaption}
                aspectRatio="3/2"
                fit="cover"
              />
            </div>
          )}

          <h2 id="lighting-quiz-q-title" className="text-lg font-bold leading-snug text-white sm:text-xl">
            {activeQuestion.question}
          </h2>

          <div className="space-y-3" role="radiogroup" aria-labelledby="lighting-quiz-q-title">
            {activeQuestion.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrectOption = idx === activeQuestion.correctIndex;
              let cardClass =
                "border-neutral-800 bg-[#121215] text-neutral-200 hover:border-neutral-600";

              if (!checkedCurrent && isSelected) {
                cardClass = "border-amber-500 bg-amber-500/10 text-white ring-1 ring-amber-500/40";
              } else if (checkedCurrent && isCorrectOption) {
                cardClass = "border-emerald-500/60 bg-emerald-500/15 text-emerald-100";
              } else if (checkedCurrent && isSelected && !isCorrectOption) {
                cardClass = "border-rose-500/60 bg-rose-500/15 text-rose-100";
              }

              return (
                <button
                  key={idx}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  disabled={checkedCurrent}
                  onClick={() => setSelectedOption(idx)}
                  className={`flex w-full items-start gap-3.5 rounded-xl border p-4 text-left text-sm transition-all ${cardClass}`}
                >
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-bold ${
                      checkedCurrent && isCorrectOption
                        ? "border-emerald-400 bg-emerald-500 text-neutral-950"
                        : checkedCurrent && isSelected && !isCorrectOption
                          ? "border-rose-400 bg-rose-500 text-white"
                          : isSelected
                            ? "border-amber-400 bg-amber-500 text-neutral-950"
                            : "border-neutral-600 text-neutral-400"
                    }`}
                  >
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="leading-relaxed">{opt}</span>
                </button>
              );
            })}
          </div>

          {checkedCurrent && (
            <div
              role="status"
              className={`rounded-xl border p-4 sm:p-5 space-y-2 ${
                selectedOption === activeQuestion.correctIndex
                  ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-100"
                  : "border-rose-500/35 bg-rose-500/10 text-rose-100"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider">
                  {selectedOption === activeQuestion.correctIndex
                    ? "Correct!"
                    : `Incorrect — Option ${String.fromCharCode(65 + activeQuestion.correctIndex)} is right`}
                </span>
                <Link
                  href={activeQuestion.relatedRoute}
                  className="text-xs font-semibold underline decoration-current underline-offset-4 hover:opacity-80"
                >
                  Review Lesson →
                </Link>
              </div>
              <p className="text-xs leading-relaxed sm:text-sm">{activeQuestion.explanation}</p>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-800 pt-4">
            <button
              type="button"
              onClick={() => resetForCategory(selectedCategory)}
              className="rounded-xl border border-neutral-800 bg-neutral-900 px-3.5 py-2 text-xs font-medium text-neutral-400 hover:text-white"
            >
              Restart Quiz
            </button>

            {!checkedCurrent ? (
              <button
                type="button"
                disabled={selectedOption === null}
                onClick={handleCheck}
                className="min-h-[42px] rounded-xl bg-amber-500 px-5 py-2 text-xs font-bold text-neutral-950 hover:bg-amber-400 disabled:opacity-40"
              >
                Check Answer
              </button>
            ) : (
              <button
                type="button"
                onClick={handleAdvance}
                className="min-h-[42px] rounded-xl bg-emerald-500 px-5 py-2 text-xs font-bold text-neutral-950 hover:bg-emerald-400"
              >
                {currentIndex < questions.length - 1
                  ? "Next Question →"
                  : "Complete & Save Score →"}
              </button>
            )}
          </div>
        </section>
      ) : (
        <section
          aria-labelledby="lighting-quiz-summary-heading"
          className="rounded-2xl border border-neutral-800 bg-[#161619] p-6 sm:p-8 shadow-md space-y-8"
        >
          <div className="flex flex-col gap-4 border-b border-neutral-800 pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-300">
                Lighting Quiz Complete
              </span>
              <h2 id="lighting-quiz-summary-heading" className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
                {summary.percentage >= 85
                  ? "Lighting Master!"
                  : summary.percentage >= 65
                    ? "Solid Lighting Instincts"
                    : "Keep Practicing & Experimenting"}
              </h2>
              <p className="mt-1 text-sm text-neutral-400">
                You answered {summary.correctCount} out of {summary.totalQuestions} questions correctly.
              </p>
            </div>

            <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 px-6 py-4 text-center">
              <span className="block text-3xl font-black font-mono text-amber-400">
                {summary.percentage}%
              </span>
              <span className="text-[11px] font-mono uppercase text-neutral-300">
                Score
              </span>
            </div>
          </div>

          {/* Category-Wise Breakdown */}
          {summary.categoryBreakdown.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-300">
                Category Performance Breakdown
              </h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {summary.categoryBreakdown.map((cat) => (
                  <div
                    key={cat.category}
                    className="rounded-xl border border-neutral-800 bg-[#121215] p-4"
                  >
                    <span className="text-xs font-semibold text-white">{cat.label}</span>
                    <div className="mt-2 flex items-baseline justify-between">
                      <span className="text-lg font-bold font-mono text-amber-400">
                        {cat.correct}/{cat.total}
                      </span>
                      <span className="text-xs font-mono text-neutral-400">{cat.percentage}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Review Incorrect Answers */}
          {summary.incorrectAttempts.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-rose-300">
                Review Incorrect Answers ({summary.incorrectAttempts.length})
              </h3>
              <div className="space-y-3">
                {summary.incorrectAttempts.map((missed, idx) => (
                  <div
                    key={missed.question.id}
                    className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-4 space-y-2"
                  >
                    <p className="text-sm font-semibold text-white">
                      {idx + 1}. {missed.question.question}
                    </p>
                    <p className="text-xs text-rose-300">
                      Your answer: {missed.question.options[missed.selectedIndex]}
                    </p>
                    <p className="text-xs text-emerald-300">
                      Correct answer: {missed.question.options[missed.question.correctIndex]}
                    </p>
                    <p className="text-xs leading-relaxed text-neutral-300">
                      {missed.question.explanation}
                    </p>
                    <Link
                      href={missed.question.relatedRoute}
                      className="inline-block text-xs font-semibold text-amber-400 hover:text-amber-300"
                    >
                      Open Lesson →
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-800 pt-5">
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => resetForCategory(selectedCategory)}
                className="min-h-[42px] rounded-xl bg-amber-500 px-5 py-2 text-xs font-bold text-neutral-950 hover:bg-amber-400 transition-colors"
              >
                Retry Quiz
              </button>
              <Link
                href={`/chat?prompt=${encodeURIComponent(
                  `I scored ${summary.percentage}% on the ShutterWise Lighting Mastery quiz. Help me strengthen my understanding of lighting contrast, Kelvin White Balance, and flash sync.`
                )}`}
                className="inline-flex min-h-[42px] items-center rounded-xl border border-neutral-700 bg-neutral-900 px-4 py-2 text-xs font-semibold text-neutral-200 hover:border-neutral-500"
              >
                Discuss Result with AI Mentor
              </Link>
            </div>

            <Link
              href="/learn/lighting"
              className="text-xs font-semibold text-neutral-300 hover:text-white transition-colors"
            >
              Return to Lighting Mastery Hub →
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
