"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getPhase6ProgressSummary } from "@/lib/progress";
import { SafePhotographyImage } from "@/components/photography/SafePhotographyImage";

export function Phase6CurriculumTrack() {
  const [summary, setSummary] = useState({
    completedLessons: 0,
    completedChallenges: 0,
    totalCompleted: 0,
    totalItems: 17,
    percentage: 0,
    bestQuizPct: null as number | null,
    quizAttempts: 0,
  });

  useEffect(() => {
    const sync = () => {
      setSummary(getPhase6ProgressSummary());
    };
    const frame = requestAnimationFrame(sync);
    window.addEventListener("shutterwise_progress_updated", sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("shutterwise_progress_updated", sync);
    };
  }, []);

  return (
    <section aria-labelledby="phase6-track-heading" className="space-y-5">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-amber-400">
            Phase 6 · Dedicated Track
          </span>
          <h2 id="phase6-track-heading" className="mt-1 text-2xl font-bold text-neutral-100">
            Lighting Mastery — Learn to Control Light
          </h2>
          <p className="mt-1 text-sm text-neutral-400">
            Understand natural and artificial lighting, master lighting direction, experiment with modifiers, simulate setups in 2D, and create professional-looking photographs.
          </p>
        </div>

        <span className="text-xs font-mono text-amber-300">
          {summary.totalCompleted}/{summary.totalItems} Completed ({summary.percentage}%)
        </span>
      </div>

      <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-amber-500/35 bg-[#161619] lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SafePhotographyImage
            src="/images/photography/lighting/softbox-studio-setup.jpg"
            alt="Studio lighting softbox positioned off camera illuminating a model on seamless paper"
            aspectRatio="3/2"
            fit="cover"
          />
        </div>

        <div className="lg:col-span-7 flex flex-col justify-between p-6 sm:p-8 space-y-5">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-amber-500/35 bg-amber-500/15 px-3 py-1 text-[11px] font-mono font-bold text-amber-300">
                9 Modules · 8 Challenges · 18 Quiz Qs
              </span>
              <span className="rounded-full border border-neutral-700 bg-neutral-900 px-2.5 py-0.5 text-[11px] font-mono text-neutral-300">
                {summary.completedLessons}/9 Modules · {summary.completedChallenges}/8 Challenges
              </span>
              {summary.bestQuizPct !== null && (
                <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-mono text-emerald-300">
                  Best Lighting Quiz: {summary.bestQuizPct}%
                </span>
              )}
            </div>

            <h3 className="text-xl font-bold text-white">
              From Window Daylight &amp; Golden Hour to Multi-Light Studios
            </h3>
            <p className="text-sm leading-relaxed text-neutral-300">
              Experiment interactively inside the 2D Studio Lighting Simulator and Kelvin White Balance Lab, inspect 10 directional diagrams, and solve 18 lighting recognition &amp; flash sync questions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <Link
              href="/learn/lighting"
              className="inline-flex min-h-[42px] items-center rounded-xl bg-amber-500 px-5 py-2 text-xs font-bold text-neutral-950 hover:bg-amber-400 transition-colors"
            >
              Open Lighting Mastery →
            </Link>
            <Link
              href="/learn/lighting/simulator"
              className="inline-flex min-h-[42px] items-center rounded-xl border border-neutral-700 bg-neutral-900 px-4 py-2 text-xs font-semibold text-neutral-200 hover:border-amber-500/45 hover:text-amber-300 transition-colors"
            >
              2D Lighting Simulator
            </Link>
            <Link
              href="/learn/lighting/challenges"
              className="inline-flex min-h-[42px] items-center rounded-xl border border-neutral-700 bg-neutral-900 px-4 py-2 text-xs font-semibold text-neutral-200 hover:border-emerald-500/45 hover:text-emerald-300 transition-colors"
            >
              8 Challenges
            </Link>
            <Link
              href="/learn/lighting/quiz"
              className="inline-flex min-h-[42px] items-center rounded-xl border border-neutral-700 bg-neutral-900 px-4 py-2 text-xs font-semibold text-neutral-200 hover:border-violet-500/45 hover:text-violet-300 transition-colors"
            >
              Lighting Quiz
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
