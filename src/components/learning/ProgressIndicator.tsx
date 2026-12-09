"use client";

import { useState, useEffect } from "react";
import type { TopicSlug } from "@/types/photography";
import {
  LEGACY_LESSONS_STORAGE_KEY,
  getPhase5CompletedLessons,
  togglePhase5LessonCompleted,
  getPhase6CompletedItems,
  togglePhase6ItemCompleted,
  getPhase6ProgressSummary,
  getQuizScoresMap,
} from "@/lib/progress";

export function getCompletedLessonsFromStorage(): TopicSlug[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(LEGACY_LESSONS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCompletedLessonsToStorage(completed: TopicSlug[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(LEGACY_LESSONS_STORAGE_KEY, JSON.stringify(completed));
  } catch {
    // ignore
  }
}

export function LessonCompletionButton({ slug }: { slug: TopicSlug }) {
  const [completed, setCompleted] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const list = getCompletedLessonsFromStorage();
      setCompleted(list.includes(slug));
      setMounted(true);
    });
    return () => cancelAnimationFrame(frame);
  }, [slug]);

  const toggle = () => {
    const list = getCompletedLessonsFromStorage();
    let updated: TopicSlug[];
    if (list.includes(slug)) {
      updated = list.filter((s) => s !== slug);
      setCompleted(false);
    } else {
      updated = [...list, slug];
      setCompleted(true);
    }
    saveCompletedLessonsToStorage(updated);
    window.dispatchEvent(new Event("shutterwise_progress_updated"));
  };

  if (!mounted) {
    return (
      <div className="h-10 w-48 rounded-xl bg-neutral-800/50 animate-pulse border border-neutral-700/40" />
    );
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className={`inline-flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-xs font-semibold tracking-wide transition-all shadow-sm ${
        completed
          ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30"
          : "bg-neutral-800 hover:bg-neutral-700 text-neutral-200 border border-neutral-700 hover:border-neutral-600"
      }`}
    >
      <span
        className={`flex h-4 w-4 items-center justify-center rounded-full border transition-colors ${
          completed
            ? "border-emerald-400 bg-emerald-500 text-neutral-950 font-bold"
            : "border-neutral-500 bg-transparent"
        }`}
      >
        {completed && (
          <svg className="h-3 w-3 stroke-[3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
        )}
      </span>
      <span>{completed ? "Lesson Mastered" : "Mark as Mastered"}</span>
    </button>
  );
}

/**
 * Reusable Phase 5 completion button for any genre, composition, or focus lesson identifier.
 */
export function TrackLessonCompletionButton({
  lessonId,
  label = "Mark Lesson Completed",
}: {
  lessonId: string;
  label?: string;
}) {
  const [completed, setCompleted] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const sync = () => {
      setCompleted(getPhase5CompletedLessons().includes(lessonId));
    };
    const frame = requestAnimationFrame(() => {
      sync();
      setMounted(true);
    });
    window.addEventListener("shutterwise_progress_updated", sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("shutterwise_progress_updated", sync);
    };
  }, [lessonId]);

  if (!mounted) {
    return (
      <div className="h-10 w-48 rounded-xl bg-neutral-800/50 animate-pulse border border-neutral-700/40" />
    );
  }

  return (
    <button
      type="button"
      onClick={() => {
        const result = togglePhase5LessonCompleted(lessonId);
        setCompleted(result.completed);
      }}
      className={`min-h-[40px] inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold tracking-wide transition-all shadow-sm ${
        completed
          ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30"
          : "bg-neutral-800 hover:bg-neutral-700 text-neutral-200 border border-neutral-700 hover:border-neutral-600"
      }`}
    >
      <span
        className={`flex h-4 w-4 items-center justify-center rounded-full border transition-colors ${
          completed
            ? "border-emerald-400 bg-emerald-500 text-neutral-950 font-bold"
            : "border-neutral-500 bg-transparent"
        }`}
      >
        {completed && (
          <svg className="h-3 w-3 stroke-[3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
        )}
      </span>
      <span>{completed ? "Completed" : label}</span>
    </button>
  );
}

export function TrackCompletionBadge({ lessonId }: { lessonId: string }) {
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const sync = () => {
      setCompleted(getPhase5CompletedLessons().includes(lessonId));
    };
    const frame = requestAnimationFrame(sync);
    window.addEventListener("shutterwise_progress_updated", sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("shutterwise_progress_updated", sync);
    };
  }, [lessonId]);

  if (!completed) return null;

  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-mono text-emerald-300 border border-emerald-500/30">
      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
      Completed
    </span>
  );
}

export function LearningDashboardProgress({
  totalLessons = 6,
  totalPhase5Lessons = 17,
  totalPhase6Items = 17,
}: {
  totalLessons?: number;
  totalPhase5Lessons?: number;
  totalPhase6Items?: number;
}) {
  const [coreCount, setCoreCount] = useState(0);
  const [phase5Count, setPhase5Count] = useState(0);
  const [phase6Count, setPhase6Count] = useState(0);
  const [bestQuizPct, setBestQuizPct] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const update = () => {
      setCoreCount(getCompletedLessonsFromStorage().length);
      setPhase5Count(getPhase5CompletedLessons().length);
      const p6 = getPhase6ProgressSummary();
      setPhase6Count(Math.min(totalPhase6Items, p6.totalCompleted));
      const scores = Object.values(getQuizScoresMap());
      if (scores.length > 0) {
        setBestQuizPct(Math.max(...scores.map((s) => s.percentage)));
      } else {
        setBestQuizPct(null);
      }
    };
    const frame = requestAnimationFrame(() => {
      update();
      setMounted(true);
    });
    window.addEventListener("shutterwise_progress_updated", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("shutterwise_progress_updated", update);
    };
  }, [totalPhase6Items]);

  if (!mounted) {
    return <div className="h-24 w-full rounded-2xl bg-neutral-800/30 animate-pulse border border-neutral-800" />;
  }

  const totalAll = totalLessons + totalPhase5Lessons + totalPhase6Items;
  const completedAll = Math.min(totalAll, coreCount + phase5Count + phase6Count);
  const percentage = Math.round((completedAll / Math.max(1, totalAll)) * 100);

  return (
    <div className="rounded-2xl border border-neutral-800 bg-[#161619] p-5 sm:p-6 shadow-md space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-amber-400">
            Your Learning Journey
          </span>
          <h2 className="text-lg font-bold text-neutral-100 flex flex-wrap items-center gap-2 mt-0.5">
            Overall Curriculum Progress
            <span className="text-xs font-mono font-medium rounded-full bg-neutral-800 px-2.5 py-0.5 text-neutral-300 border border-neutral-700">
              {coreCount}/{totalLessons} Core Optics
            </span>
            <span className="text-xs font-mono font-medium rounded-full bg-neutral-800 px-2.5 py-0.5 text-sky-300 border border-neutral-700">
              {phase5Count}/{totalPhase5Lessons} Genres &amp; Composition
            </span>
            <span className="text-xs font-mono font-medium rounded-full bg-neutral-800 px-2.5 py-0.5 text-amber-300 border border-neutral-700">
              {phase6Count}/{totalPhase6Items} Lighting Mastery
            </span>
            {bestQuizPct !== null && (
              <span className="text-xs font-mono font-medium rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-emerald-300 border border-emerald-500/30">
                Top Quiz: {bestQuizPct}%
              </span>
            )}
          </h2>
        </div>
        <div className="text-right">
          <span className="text-2xl font-black font-mono text-amber-400">{percentage}%</span>
          <span className="text-xs text-neutral-400 block -mt-1">Completed</span>
        </div>
      </div>

      <div className="h-2.5 w-full rounded-full bg-neutral-800/80 overflow-hidden border border-neutral-700/30">
        <div
          className="h-full rounded-full bg-gradient-to-r from-amber-500 via-amber-400 to-emerald-400 transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

export function Phase6CompletionButton({
  itemId,
  label = "Mark Module Completed",
}: {
  itemId: string;
  label?: string;
}) {
  const [completed, setCompleted] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const sync = () => {
      setCompleted(getPhase6CompletedItems().includes(itemId));
    };
    const frame = requestAnimationFrame(() => {
      sync();
      setMounted(true);
    });
    window.addEventListener("shutterwise_progress_updated", sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("shutterwise_progress_updated", sync);
    };
  }, [itemId]);

  if (!mounted) {
    return (
      <div className="h-10 w-48 rounded-xl bg-neutral-800/50 animate-pulse border border-neutral-700/40" />
    );
  }

  return (
    <button
      type="button"
      onClick={() => {
        const result = togglePhase6ItemCompleted(itemId);
        setCompleted(result.completed);
      }}
      className={`min-h-[40px] inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold tracking-wide transition-all shadow-sm ${
        completed
          ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30"
          : "bg-neutral-800 hover:bg-neutral-700 text-neutral-200 border border-neutral-700 hover:border-neutral-600"
      }`}
    >
      <span
        className={`flex h-4 w-4 items-center justify-center rounded-full border transition-colors ${
          completed
            ? "border-emerald-400 bg-emerald-500 text-neutral-950 font-bold"
            : "border-neutral-500 bg-transparent"
        }`}
      >
        {completed && (
          <svg className="h-3 w-3 stroke-[3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
        )}
      </span>
      <span>{completed ? "Completed" : label}</span>
    </button>
  );
}

export function Phase6CompletionBadge({ itemId }: { itemId: string }) {
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const sync = () => {
      setCompleted(getPhase6CompletedItems().includes(itemId));
    };
    const frame = requestAnimationFrame(sync);
    window.addEventListener("shutterwise_progress_updated", sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("shutterwise_progress_updated", sync);
    };
  }, [itemId]);

  if (!completed) return null;

  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-mono text-emerald-300 border border-emerald-500/30">
      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
      Completed
    </span>
  );
}

export function Phase6HubProgressBanner() {
  const [summary, setSummary] = useState({
    completedLessons: 0,
    completedChallenges: 0,
    totalCompleted: 0,
    totalItems: 17,
    percentage: 0,
    bestQuizPct: null as number | null,
    quizAttempts: 0,
  });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const sync = () => {
      setSummary(getPhase6ProgressSummary());
    };
    const frame = requestAnimationFrame(() => {
      sync();
      setMounted(true);
    });
    window.addEventListener("shutterwise_progress_updated", sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("shutterwise_progress_updated", sync);
    };
  }, []);

  if (!mounted) {
    return <div className="h-24 w-full rounded-2xl bg-neutral-800/30 animate-pulse border border-neutral-800" />;
  }

  return (
    <div className="rounded-2xl border border-amber-500/25 bg-[#161619] p-5 sm:p-6 shadow-md space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-amber-400">
            Phase 6 · Lighting Mastery Tracker
          </span>
          <h2 className="mt-1 flex flex-wrap items-center gap-2 text-lg font-bold text-white">
            <span>Track Completion</span>
            <span className="rounded-full border border-neutral-700 bg-neutral-900 px-2.5 py-0.5 text-xs font-mono font-medium text-neutral-300">
              {summary.completedLessons}/9 Modules
            </span>
            <span className="rounded-full border border-neutral-700 bg-neutral-900 px-2.5 py-0.5 text-xs font-mono font-medium text-sky-300">
              {summary.completedChallenges}/8 Challenges
            </span>
            {summary.bestQuizPct !== null && (
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-mono font-medium text-emerald-300">
                Best Quiz: {summary.bestQuizPct}% ({summary.quizAttempts} attempts)
              </span>
            )}
          </h2>
        </div>

        <div className="text-left sm:text-right">
          <span className="text-2xl font-black font-mono text-amber-400">{summary.percentage}%</span>
          <span className="block -mt-1 text-xs text-neutral-400">Lighting Progress</span>
        </div>
      </div>

      <div className="h-2.5 w-full overflow-hidden rounded-full border border-neutral-700/30 bg-neutral-800/80">
        <div
          className="h-full rounded-full bg-gradient-to-r from-amber-500 via-amber-400 to-emerald-400 transition-all duration-500"
          style={{ width: `${summary.percentage}%` }}
        />
      </div>
    </div>
  );
}
