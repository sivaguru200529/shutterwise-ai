"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import type { QuizQuestion, QuizScoreRecord } from "@/types/photography";
import { getPhase5QuizQuestions, type QuizTrackId } from "@/data/photography/quiz-phase5";
import { SafePhotographyImage } from "@/components/photography/SafePhotographyImage";
import { saveQuizScore, getQuizScoresMap } from "@/lib/progress";

const TRACK_TABS: { id: QuizTrackId; label: string; description: string }[] = [
  { id: "all", label: "Full Assessment (15)", description: "Genres, Composition & Focus combined" },
  { id: "genre", label: "Photo Genres (5)", description: "Settings & field scenarios" },
  { id: "composition", label: "Visual Composition (5)", description: "Image analysis & framing" },
  { id: "focus", label: "Focus & Optics (5)", description: "AF modes, tracking & depth" },
];

const TRACK_LABELS: Record<QuizTrackId, string> = {
  all: "Phase 5 Complete Assessment",
  genre: "Photography Genres Quiz",
  composition: "Visual Composition Quiz",
  focus: "Focus & Camera Techniques Quiz",
};

function createQuizScoreRecord(
  track: QuizTrackId,
  score: number,
  total: number
): QuizScoreRecord {
  return {
    quizId: `phase5-${track}`,
    title: TRACK_LABELS[track],
    score,
    total,
    percentage: Math.round((score / Math.max(1, total)) * 100),
    completedAt: Date.now(),
  };
}

interface AnsweredAttempt {
  question: QuizQuestion;
  selectedIndex: number;
  isCorrect: boolean;
}

export function InteractivePhotographyQuiz() {
  const [selectedTrack, setSelectedTrack] = useState<QuizTrackId>("all");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [checkedCurrent, setCheckedCurrent] = useState(false);
  const [attempts, setAttempts] = useState<AnsweredAttempt[]>([]);
  const [completedQuiz, setCompletedQuiz] = useState(false);
  const [bestRecordPct, setBestRecordPct] = useState<number | null>(null);

  const questions = getPhase5QuizQuestions(selectedTrack);
  const activeQuestion = questions[currentIndex];

  useEffect(() => {
    const syncBest = () => {
      const scores = getQuizScoresMap();
      const record = scores[`phase5-${selectedTrack}`];
      setBestRecordPct(record ? record.percentage : null);
    };
    const frame = requestAnimationFrame(syncBest);
    return () => cancelAnimationFrame(frame);
  }, [selectedTrack, completedQuiz]);

  const resetQuizForTrack = (nextTrack: QuizTrackId) => {
    setSelectedTrack(nextTrack);
    setCurrentIndex(0);
    setSelectedOption(null);
    setCheckedCurrent(false);
    setAttempts([]);
    setCompletedQuiz(false);
  };

  const handleCheckAnswer = () => {
    if (selectedOption === null || !activeQuestion || checkedCurrent) return;
    const isCorrect = selectedOption === activeQuestion.correctIndex;
    const nextAttempt: AnsweredAttempt = {
      question: activeQuestion,
      selectedIndex: selectedOption,
      isCorrect,
    };
    setCheckedCurrent(true);
    setAttempts((prev) => [...prev, nextAttempt]);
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
    saveQuizScore(createQuizScoreRecord(selectedTrack, totalCorrect, questions.length));
    setCompletedQuiz(true);
  };

  const correctSoFar = attempts.filter((a) => a.isCorrect).length;
  const currentProgressPct = Math.round(
    ((completedQuiz ? questions.length : currentIndex + (checkedCurrent ? 1 : 0)) /
      Math.max(1, questions.length)) *
      100
  );

  // Category breakdown for Final Summary
  const categoryBreakdown = (["genre", "composition", "focus"] as const)
    .map((cat) => {
      const catAttempts = attempts.filter((a) => a.question.category === cat);
      const catCorrect = catAttempts.filter((a) => a.isCorrect).length;
      return {
        category: cat,
        label:
          cat === "genre"
            ? "Photography Genres"
            : cat === "composition"
              ? "Visual Composition"
              : "Focus & Optics",
        correct: catCorrect,
        total: catAttempts.length,
      };
    })
    .filter((entry) => entry.total > 0);

  return (
    <div className="space-y-8">
      {/* Top Breadcrumb & Track Filter */}
      <div className="flex flex-col gap-4 rounded-2xl border border-neutral-800 bg-[#161619] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-neutral-400">
            <Link href="/learn" className="hover:text-neutral-200 transition-colors">
              Learning Hub
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-white">Interactive Photography Quiz</span>
          </nav>

          {bestRecordPct !== null && (
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-mono font-semibold text-emerald-300">
              Saved Best ({TRACK_LABELS[selectedTrack]}): {bestRecordPct}%
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {TRACK_TABS.map((tab) => {
            const active = selectedTrack === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => resetQuizForTrack(tab.id)}
                className={`min-h-[40px] rounded-xl border px-3.5 py-2 text-left transition-all ${
                  active
                    ? "border-amber-500 bg-amber-500 text-neutral-950 font-semibold"
                    : "border-neutral-800 bg-[#121215] text-neutral-300 hover:border-neutral-600 hover:text-white"
                }`}
              >
                <span className="block text-xs">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Quiz Body or Summary */}
      {!completedQuiz && activeQuestion ? (
        <section
          aria-labelledby="quiz-question-title"
          className="rounded-2xl border border-neutral-800 bg-[#161619] p-6 sm:p-8 shadow-md space-y-6"
        >
          {/* Progress Bar & Running Score */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2.5">
                <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 font-mono font-semibold text-amber-300">
                  Question {currentIndex + 1} of {questions.length}
                </span>
                {activeQuestion.category && (
                  <span className="rounded-full border border-neutral-700 bg-neutral-900 px-2.5 py-0.5 font-mono uppercase tracking-wider text-neutral-400">
                    {activeQuestion.category}
                  </span>
                )}
              </div>

              <span className="font-mono font-semibold text-emerald-400">
                Score: {correctSoFar}/{attempts.length || 0} answered
              </span>
            </div>

            <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-500 to-emerald-400 transition-all duration-300"
                style={{ width: `${currentProgressPct}%` }}
              />
            </div>
          </div>

          {/* Optional Image Prompt */}
          {activeQuestion.imageSrc && (
            <div className="max-w-3xl">
              <SafePhotographyImage
                key={activeQuestion.imageSrc}
                src={activeQuestion.imageSrc}
                alt={activeQuestion.imageAlt ?? "Photography quiz visual reference"}
                caption={activeQuestion.imageCaption}
                aspectRatio={
                  activeQuestion.imageSrc.includes("Aperture shutter") ? "4/3" : "3/2"
                }
                fit={
                  activeQuestion.imageSrc.includes("Aperture shutter") ? "contain" : "cover"
                }
              />
            </div>
          )}

          {/* Question Stem */}
          <div>
            <h2
              id="quiz-question-title"
              className="text-lg font-bold leading-snug text-white sm:text-xl"
            >
              {activeQuestion.question}
            </h2>
          </div>

          {/* Options */}
          <div className="space-y-3" role="radiogroup" aria-labelledby="quiz-question-title">
            {activeQuestion.options.map((option, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrectOption = idx === activeQuestion.correctIndex;
              let cardStyle =
                "border-neutral-800 bg-[#121215] text-neutral-200 hover:border-neutral-600 hover:bg-neutral-900/70";

              if (!checkedCurrent && isSelected) {
                cardStyle = "border-amber-500 bg-amber-500/10 text-white ring-1 ring-amber-500/40";
              } else if (checkedCurrent && isCorrectOption) {
                cardStyle = "border-emerald-500/60 bg-emerald-500/15 text-emerald-100";
              } else if (checkedCurrent && isSelected && !isCorrectOption) {
                cardStyle = "border-rose-500/60 bg-rose-500/15 text-rose-100";
              }

              return (
                <button
                  key={idx}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  disabled={checkedCurrent}
                  onClick={() => setSelectedOption(idx)}
                  className={`flex w-full items-start gap-3.5 rounded-xl border p-4 text-left text-sm transition-all ${cardStyle}`}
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
                  <span className="leading-relaxed">{option}</span>
                </button>
              );
            })}
          </div>

          {/* Immediate Feedback Banner */}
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
                    ? "Correct Answer!"
                    : `Not quite — Option ${String.fromCharCode(65 + activeQuestion.correctIndex)} is optimal`}
                </span>
                {activeQuestion.relatedSlug && (
                  <Link
                    href={activeQuestion.relatedSlug}
                    className="text-xs font-semibold underline decoration-current underline-offset-4 hover:opacity-80"
                  >
                    Review Related Lesson →
                  </Link>
                )}
              </div>
              <p className="text-xs leading-relaxed sm:text-sm">{activeQuestion.explanation}</p>
            </div>
          )}

          {/* Action Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-800 pt-4">
            <button
              type="button"
              onClick={() => resetQuizForTrack(selectedTrack)}
              className="rounded-xl border border-neutral-800 bg-neutral-900 px-3.5 py-2 text-xs font-medium text-neutral-400 hover:border-neutral-600 hover:text-neutral-200 transition-colors"
            >
              Restart Quiz
            </button>

            {!checkedCurrent ? (
              <button
                type="button"
                disabled={selectedOption === null}
                onClick={handleCheckAnswer}
                className="min-h-[42px] rounded-xl bg-amber-500 px-5 py-2 text-xs font-bold text-neutral-950 transition-all hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Check Answer
              </button>
            ) : (
              <button
                type="button"
                onClick={handleAdvance}
                className="min-h-[42px] rounded-xl bg-emerald-500 px-5 py-2 text-xs font-bold text-neutral-950 transition-all hover:bg-emerald-400"
              >
                {currentIndex < questions.length - 1
                  ? "Next Question →"
                  : "View Final Summary →"}
              </button>
            )}
          </div>
        </section>
      ) : (
        /* Final Performance Summary */
        <section
          aria-labelledby="quiz-summary-heading"
          className="rounded-2xl border border-neutral-800 bg-[#161619] p-6 sm:p-8 shadow-md space-y-8"
        >
          {(() => {
            const finalScore = attempts.filter((a) => a.isCorrect).length;
            const totalQ = questions.length;
            const finalPct = Math.round((finalScore / Math.max(1, totalQ)) * 100);
            const masteryTier =
              finalPct >= 85
                ? "Visual Master"
                : finalPct >= 65
                  ? "Solid Field Foundations"
                  : "Keep Practicing & Reviewing";

            return (
              <>
                <div className="flex flex-col gap-4 border-b border-neutral-800 pb-6 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-mono font-semibold uppercase tracking-wider text-emerald-300">
                      Assessment Complete · {TRACK_LABELS[selectedTrack]}
                    </span>
                    <h2 id="quiz-summary-heading" className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
                      {masteryTier}
                    </h2>
                    <p className="mt-1 text-sm text-neutral-400">
                      You answered {finalScore} out of {totalQ} photography questions accurately.
                    </p>
                  </div>

                  <div className="flex items-center gap-4 rounded-2xl border border-amber-500/30 bg-amber-500/10 px-6 py-4">
                    <div className="text-center">
                      <span className="block text-3xl font-black font-mono text-amber-400">
                        {finalPct}%
                      </span>
                      <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-300">
                        Final Score
                      </span>
                    </div>
                  </div>
                </div>

                {/* Category Breakdown */}
                {categoryBreakdown.length > 0 && (
                  <div>
                    <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-neutral-300">
                      Score Breakdown by Skill Area
                    </h3>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      {categoryBreakdown.map((item) => {
                        const catPct = Math.round((item.correct / Math.max(1, item.total)) * 100);
                        return (
                          <div
                            key={item.category}
                            className="rounded-xl border border-neutral-800 bg-[#121215] p-4"
                          >
                            <span className="text-xs font-semibold text-neutral-200">{item.label}</span>
                            <div className="mt-2 flex items-baseline justify-between">
                              <span className="text-xl font-bold font-mono text-amber-400">
                                {item.correct}/{item.total}
                              </span>
                              <span className="text-xs font-mono text-neutral-400">{catPct}%</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Missed Questions Review */}
                {attempts.some((a) => !a.isCorrect) && (
                  <div className="space-y-3">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-rose-300">
                      Questions to Review ({attempts.filter((a) => !a.isCorrect).length})
                    </h3>
                    <div className="space-y-3">
                      {attempts
                        .filter((a) => !a.isCorrect)
                        .map((missed, idx) => (
                          <div
                            key={missed.question.id}
                            className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-4 space-y-2"
                          >
                            <p className="text-sm font-semibold text-white">
                              {idx + 1}. {missed.question.question}
                            </p>
                            <p className="text-xs text-rose-300">
                              Your choice: {missed.question.options[missed.selectedIndex]}
                            </p>
                            <p className="text-xs text-emerald-300">
                              Correct answer: {missed.question.options[missed.question.correctIndex]}
                            </p>
                            <p className="text-xs leading-relaxed text-neutral-300">
                              {missed.question.explanation}
                            </p>
                            {missed.question.relatedSlug && (
                              <Link
                                href={missed.question.relatedSlug}
                                className="inline-block text-xs font-semibold text-amber-400 hover:text-amber-300"
                              >
                                Study Related Lesson →
                              </Link>
                            )}
                          </div>
                        ))}
                    </div>
                  </div>
                )}

                {/* Actions Footer */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-800 pt-5">
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => resetQuizForTrack(selectedTrack)}
                      className="min-h-[42px] rounded-xl bg-amber-500 px-5 py-2 text-xs font-bold text-neutral-950 hover:bg-amber-400 transition-colors"
                    >
                      Retry Quiz
                    </button>
                    <Link
                      href={`/chat?prompt=${encodeURIComponent(
                        `I scored ${finalPct}% on the ${TRACK_LABELS[selectedTrack]}. Can you quiz me gently or review weak points in composition, autofocus, and camera genres?`
                      )}`}
                      className="inline-flex min-h-[42px] items-center rounded-xl border border-neutral-700 bg-neutral-900 px-4 py-2 text-xs font-semibold text-neutral-200 hover:border-neutral-500"
                    >
                      Review Score with AI Mentor
                    </Link>
                  </div>

                  <Link
                    href="/learn"
                    className="text-xs font-semibold text-neutral-300 hover:text-white transition-colors"
                  >
                    Return to Learning Hub →
                  </Link>
                </div>
              </>
            );
          })()}
        </section>
      )}
    </div>
  );
}
