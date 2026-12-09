import Link from "next/link";
import { Phase6CompletionButton } from "@/components/learning/ProgressIndicator";

interface LightingSubpageBarProps {
  currentTitle: string;
  itemId?: string;
  markLabel?: string;
}

export function LightingBreadcrumbBar({
  currentTitle,
  itemId,
  markLabel = "Mark Lesson Completed",
}: LightingSubpageBarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-neutral-800 bg-[#161619] px-5 py-4">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-neutral-400">
        <Link href="/learn" className="hover:text-neutral-200 transition-colors">
          Learning Hub
        </Link>
        <span aria-hidden="true">/</span>
        <Link href="/learn/lighting" className="hover:text-neutral-200 transition-colors">
          Lighting Mastery
        </Link>
        <span aria-hidden="true">/</span>
        <span className="font-semibold text-white">{currentTitle}</span>
      </nav>

      <div className="flex flex-wrap items-center gap-3">
        <Link
          href="/learn/lighting/simulator"
          className="rounded-lg border border-neutral-700 bg-neutral-900 px-3 py-1.5 text-xs font-medium text-neutral-200 hover:border-amber-500/40 hover:text-amber-300 transition-colors"
        >
          Open Simulator
        </Link>
        {itemId && <Phase6CompletionButton itemId={itemId} label={markLabel} />}
      </div>
    </div>
  );
}

export function LightingAiMentorCard({
  topicTitle,
  prompts,
}: {
  topicTitle: string;
  prompts: readonly string[];
}) {
  return (
    <section
      aria-labelledby="lighting-ai-mentor-heading"
      className="rounded-2xl border border-neutral-800 bg-[#161619] p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400">
            Groq AI Lighting Tutor
          </span>
          <h2 id="lighting-ai-mentor-heading" className="mt-1 text-base font-bold text-white">
            Ask ShutterWise AI About {topicTitle}
          </h2>
          <p className="mt-1 text-xs text-neutral-400">
            Explore light trade-offs, modifier placement, and exposure adjustments inside the AI Mentor workspace.
          </p>
        </div>
        <Link
          href="/learn/lighting/quiz"
          className="rounded-xl border border-amber-500/35 bg-amber-500/15 px-3.5 py-2 text-xs font-semibold text-amber-300 hover:bg-amber-500/25 transition-colors"
        >
          Test Lighting Quiz →
        </Link>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
        {prompts.map((prompt, idx) => (
          <Link
            key={idx}
            href={`/chat?prompt=${encodeURIComponent(prompt)}`}
            className="group flex flex-col justify-between rounded-xl border border-neutral-800 bg-[#121215] p-4 text-xs leading-relaxed text-neutral-200 transition-all hover:border-amber-500/45 hover:bg-neutral-900"
          >
            <span>“{prompt}”</span>
            <span className="mt-3 font-semibold text-amber-400 group-hover:text-amber-300">
              Ask in AI Chat →
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function LightingBottomNav({
  prevHref,
  prevLabel,
  nextHref,
  nextLabel,
}: {
  prevHref?: string;
  prevLabel?: string;
  nextHref?: string;
  nextLabel?: string;
}) {
  return (
    <nav
      aria-label="Lighting module navigation"
      className="flex flex-col gap-3 border-t border-neutral-800 pt-6 sm:flex-row sm:items-center sm:justify-between"
    >
      {prevHref && prevLabel ? (
        <Link
          href={prevHref}
          className="flex items-center gap-3 rounded-xl border border-neutral-800 bg-[#161619] px-4 py-3 text-left transition-colors hover:border-neutral-600"
        >
          <span className="text-neutral-400">←</span>
          <div>
            <span className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500">
              Previous Section
            </span>
            <span className="text-sm font-semibold text-white">{prevLabel}</span>
          </div>
        </Link>
      ) : (
        <Link
          href="/learn/lighting"
          className="inline-flex items-center gap-2 rounded-xl border border-neutral-800 bg-[#161619] px-4 py-3 text-xs font-semibold text-neutral-300 hover:border-neutral-600"
        >
          ← Back to Lighting Mastery Hub
        </Link>
      )}

      {nextHref && nextLabel && (
        <Link
          href={nextHref}
          className="flex items-center gap-3 rounded-xl border border-neutral-800 bg-[#161619] px-4 py-3 text-right transition-colors hover:border-neutral-600"
        >
          <div>
            <span className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500">
              Next Section
            </span>
            <span className="text-sm font-semibold text-white">{nextLabel}</span>
          </div>
          <span className="text-neutral-400">→</span>
        </Link>
      )}
    </nav>
  );
}
