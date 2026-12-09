"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { LightingChallenge } from "@/types/lighting";
import {
  getChallengeChecklistMap,
  toggleChallengeChecklistStep,
  getPhase6CompletedItems,
} from "@/lib/progress";
import { Phase6CompletionButton } from "@/components/learning/ProgressIndicator";

export function LightingChallengesBoard({
  challenges,
}: {
  challenges: readonly LightingChallenge[];
}) {
  const [checklists, setChecklists] = useState<Record<string, number[]>>({});
  const [completedCount, setCompletedCount] = useState(0);

  useEffect(() => {
    const sync = () => {
      setChecklists(getChallengeChecklistMap());
      const items = getPhase6CompletedItems();
      setCompletedCount(items.filter((id) => id.startsWith("challenge:")).length);
    };

    const frame = requestAnimationFrame(sync);
    window.addEventListener("shutterwise_progress_updated", sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("shutterwise_progress_updated", sync);
    };
  }, []);

  return (
    <div className="space-y-8">
      {/* Live Challenge Progress Pill Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-500/30 bg-[#161619] px-6 py-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-emerald-400">
            Field Execution Progress
          </span>
          <h2 className="text-lg font-bold text-white">
            {completedCount} of {challenges.length} Lighting Challenges Completed
          </h2>
        </div>

        <Link
          href="/learn/lighting/quiz"
          className="rounded-xl bg-amber-500 px-4 py-2 text-xs font-bold text-neutral-950 hover:bg-amber-400 transition-colors"
        >
          Finish with Lighting Quiz →
        </Link>
      </div>

      {/* 8 Challenges List */}
      <div className="space-y-6">
        {challenges.map((challenge) => {
          const checkedIndices = checklists[challenge.id] ?? [];

          return (
            <article
              key={challenge.id}
              className="rounded-2xl border border-neutral-800 bg-[#161619] p-6 sm:p-8 space-y-5 shadow-md"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-neutral-800 pb-4">
                <div>
                  <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-[11px] font-mono font-bold uppercase tracking-wider text-amber-300">
                    Challenge {challenge.number} of {challenges.length}
                  </span>
                  <h3 className="mt-2.5 text-xl font-extrabold text-white">{challenge.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-neutral-300">
                    <strong className="text-white">Objective: </strong>
                    {challenge.objective}
                  </p>
                </div>

                <Phase6CompletionButton
                  itemId={challenge.id}
                  label="Mark Challenge Done"
                />
              </div>

              {/* Equipment Badges */}
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-mono text-neutral-400 mr-1">Required gear:</span>
                {challenge.requiredEquipment.map((eq) => (
                  <span
                    key={eq}
                    className="rounded-lg border border-neutral-700 bg-neutral-900 px-2.5 py-1 text-neutral-200"
                  >
                    {eq}
                  </span>
                ))}
              </div>

              {/* Steps & Self-Assessment Checklist */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-7 space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-sky-300">
                    Action Steps
                  </h4>
                  <ol className="space-y-2">
                    {challenge.steps.map((step, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 rounded-xl border border-neutral-800 bg-[#121215] p-3 text-xs leading-relaxed text-neutral-200"
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky-500/20 font-mono text-[11px] font-bold text-sky-300">
                          {idx + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>

                  <div className="rounded-xl border border-neutral-800 bg-[#121215] p-3.5 text-xs leading-relaxed text-neutral-300 space-y-1.5">
                    <p>
                      <strong className="text-amber-300">Expected result: </strong>
                      {challenge.expectedResult}
                    </p>
                    <p>
                      <strong className="text-emerald-300">What to observe: </strong>
                      {challenge.whatToObserve}
                    </p>
                  </div>
                </div>

                {/* Persistent Interactive Self-Assessment Checklist */}
                <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-5 space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                        Self-Assessment Checklist
                      </h4>
                      <span className="text-[11px] font-mono text-emerald-300">
                        {checkedIndices.length}/{challenge.selfAssessmentChecklist.length}
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      {challenge.selfAssessmentChecklist.map((checkLabel, idx) => {
                        const checked = checkedIndices.includes(idx);
                        return (
                          <label
                            key={idx}
                            className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-neutral-800/80 bg-[#121215]/90 p-2.5 text-xs text-neutral-200 hover:border-emerald-500/40 transition-colors"
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => {
                                const updated = toggleChallengeChecklistStep(challenge.id, idx);
                                setChecklists((prev) => ({ ...prev, [challenge.id]: updated }));
                              }}
                              className="mt-0.5 h-4 w-4 rounded border-neutral-600 accent-emerald-500"
                            />
                            <span className={checked ? "line-through text-neutral-400" : ""}>
                              {checkLabel}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  <Link
                    href={`/chat?prompt=${encodeURIComponent(challenge.aiMentorPrompt)}`}
                    className="inline-flex min-h-[38px] items-center justify-center rounded-xl border border-amber-500/35 bg-amber-500/15 px-3 py-2 text-xs font-semibold text-amber-300 hover:bg-amber-500/25 transition-colors"
                  >
                    Ask AI Mentor About Challenge #{challenge.number} →
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
