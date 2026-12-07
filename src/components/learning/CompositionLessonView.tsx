import Link from "next/link";
import type { CompositionLesson } from "@/types/photography";
import { SafePhotographyImage } from "@/components/photography/SafePhotographyImage";
import { TrackLessonCompletionButton } from "@/components/learning/ProgressIndicator";

interface CompositionLessonViewProps {
  lesson: CompositionLesson;
  prevLesson: CompositionLesson | null;
  nextLesson: CompositionLesson | null;
}

export function CompositionLessonView({
  lesson,
  prevLesson,
  nextLesson,
}: CompositionLessonViewProps) {
  const lessonId = `composition:${lesson.slug}`;
  const defaultMentorPrompt = encodeURIComponent(
    `How do I apply ${lesson.title} effectively in the field without making my shots look stiff or cliché?`
  );

  return (
    <article className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb Navigation */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-2 text-xs text-neutral-400"
      >
        <Link href="/learn" className="hover:text-neutral-200 transition-colors">
          Learning Hub
        </Link>
        <span aria-hidden="true">/</span>
        <Link href="/learn/composition" className="hover:text-neutral-200 transition-colors">
          Composition Principles
        </Link>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-neutral-200">{lesson.title}</span>
      </nav>

      {/* Header */}
      <header className="mb-8 rounded-2xl border border-neutral-800 bg-[#161619] p-6 sm:p-8 shadow-md">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-[11px] font-mono font-semibold uppercase tracking-wider text-sky-300">
              Visual Composition
            </span>
            {lesson.visualExample.overlayGuide !== "none" && (
              <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-[11px] font-mono text-amber-300">
                Interactive Overlay Enabled
              </span>
            )}
          </div>
          <TrackLessonCompletionButton lessonId={lessonId} label="Mark Composition Completed" />
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          {lesson.title}
        </h1>
        <p className="mt-2 text-base font-medium text-amber-400/90 sm:text-lg">
          {lesson.subtitle}
        </p>
        <p className="mt-4 text-sm leading-relaxed text-neutral-300 sm:text-base">
          {lesson.conceptExplanation}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-neutral-800/80 pt-5">
          <Link
            href={`/chat?prompt=${defaultMentorPrompt}`}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-amber-500 px-4 py-2 text-xs font-semibold text-neutral-950 transition-colors hover:bg-amber-400"
          >
            Discuss {lesson.title} with AI Mentor
          </Link>
          <Link
            href="/learn/quiz"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-neutral-700 bg-neutral-900 px-4 py-2 text-xs font-semibold text-neutral-200 transition-colors hover:border-neutral-500 hover:text-white"
          >
            Test Composition Recognition Quiz
          </Link>
        </div>
      </header>

      {/* Interactive Visual Analysis */}
      <section aria-labelledby="visual-example-heading" className="mb-10 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="visual-example-heading" className="text-lg font-bold text-white">
            Photographic Visual Breakdown
          </h2>
          {lesson.visualExample.overlayGuide !== "none" && (
            <span className="text-xs font-mono text-neutral-400">
              Use the top-right Grid Guide button to toggle overlay lines
            </span>
          )}
        </div>

        <SafePhotographyImage
          src={lesson.visualExample.imageSrc}
          alt={lesson.visualExample.altText}
          caption={lesson.visualExample.caption}
          overlayGuide={lesson.visualExample.overlayGuide}
          overlayExplanation={lesson.visualExample.overlayExplanation}
          aspectRatio="3/2"
          fit="cover"
          priority
        />

        {/* Why It Works */}
        <div className="rounded-2xl border border-neutral-800 bg-[#161619] p-6">
          <h3 className="text-sm font-bold uppercase tracking-wider text-sky-300">
            Why This Principle Works Perceptually
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-neutral-200">
            {lesson.whyItWorks}
          </p>
        </div>
      </section>

      {/* When to Use It */}
      <section aria-labelledby="when-to-use-heading" className="mb-10">
        <h2 id="when-to-use-heading" className="mb-4 text-lg font-bold text-white">
          Best Field Scenarios to Use It
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {lesson.whenToUse.map((scenario, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-neutral-800 bg-[#161619] p-5 text-sm leading-relaxed text-neutral-300"
            >
              <span className="mb-2.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-amber-500/15 font-mono text-xs font-bold text-amber-400">
                {idx + 1}
              </span>
              <p>{scenario}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Common Mistakes */}
      <section aria-labelledby="comp-mistakes-heading" className="mb-10">
        <h2 id="comp-mistakes-heading" className="mb-4 text-lg font-bold text-white">
          Common Pitfalls &amp; Fixes
        </h2>
        <div className="space-y-3">
          {lesson.commonMistakes.map((pair, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 gap-4 rounded-2xl border border-neutral-800 bg-[#161619] p-5 md:grid-cols-2"
            >
              <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-4">
                <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-rose-400">
                  Pitfall
                </span>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-200">{pair.mistake}</p>
              </div>
              <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
                <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-emerald-400">
                  Correction
                </span>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-200">{pair.correction}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Practical Assignment */}
      <section
        aria-labelledby="comp-assignment-heading"
        className="mb-10 rounded-2xl border border-sky-500/30 bg-gradient-to-br from-sky-500/10 via-[#161619] to-[#141417] p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full border border-sky-500/35 bg-sky-500/15 px-3 py-1 text-[11px] font-mono font-semibold uppercase tracking-wider text-sky-300">
            Field Assignment
          </span>
          <TrackLessonCompletionButton lessonId={lessonId} label="Mark Composition Completed" />
        </div>
        <h2 id="comp-assignment-heading" className="mt-4 text-xl font-bold text-white">
          {lesson.practicalAssignment.title}
        </h2>
        <ol className="mt-4 space-y-2.5">
          {lesson.practicalAssignment.instructions.map((step, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 rounded-xl border border-neutral-800/80 bg-[#121215]/90 p-3.5 text-sm text-neutral-200"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-500/20 font-mono text-xs font-bold text-sky-300">
                {idx + 1}
              </span>
              <span className="leading-relaxed">{step}</span>
            </li>
          ))}
        </ol>
        <div className="mt-5 rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-4 text-xs leading-relaxed text-emerald-200">
          <strong className="uppercase tracking-wider text-emerald-300">Deliverable: </strong>
          {lesson.practicalAssignment.deliverable}
        </div>
      </section>

      {/* AI Mentor Prompts */}
      <section aria-labelledby="comp-ai-heading" className="mb-10 rounded-2xl border border-neutral-800 bg-[#161619] p-6">
        <h2 id="comp-ai-heading" className="text-base font-bold text-white">
          Explore Deeper with AI Mentor
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          {lesson.suggestedAiPrompts.map((prompt, idx) => (
            <Link
              key={idx}
              href={`/chat?prompt=${encodeURIComponent(prompt)}`}
              className="group flex flex-col justify-between rounded-xl border border-neutral-800 bg-[#121215] p-4 text-xs leading-relaxed text-neutral-200 transition-all hover:border-amber-500/40 hover:bg-neutral-900"
            >
              <span>“{prompt}”</span>
              <span className="mt-3 font-semibold text-amber-400 group-hover:text-amber-300">
                Ask AI Chat →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Pagination Footer */}
      <nav
        aria-label="Composition pagination"
        className="flex flex-col gap-3 border-t border-neutral-800 pt-6 sm:flex-row sm:items-center sm:justify-between"
      >
        {prevLesson ? (
          <Link
            href={`/learn/composition/${prevLesson.slug}`}
            className="flex items-center gap-3 rounded-xl border border-neutral-800 bg-[#161619] px-4 py-3 text-left transition-colors hover:border-neutral-600"
          >
            <span className="text-neutral-400">←</span>
            <div>
              <span className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500">
                Previous Principle
              </span>
              <span className="text-sm font-semibold text-neutral-100">{prevLesson.title}</span>
            </div>
          </Link>
        ) : (
          <Link
            href="/learn/composition"
            className="inline-flex items-center gap-2 rounded-xl border border-neutral-800 bg-[#161619] px-4 py-3 text-xs font-semibold text-neutral-300 hover:border-neutral-600"
          >
            ← Back to Composition Index
          </Link>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/learn/focus"
            className="rounded-xl border border-neutral-800 bg-[#161619] px-4 py-3 text-xs font-semibold text-neutral-300 transition-colors hover:border-sky-500/40 hover:text-sky-300"
          >
            Focus &amp; AF Techniques →
          </Link>
          {nextLesson && (
            <Link
              href={`/learn/composition/${nextLesson.slug}`}
              className="flex items-center gap-3 rounded-xl border border-neutral-800 bg-[#161619] px-4 py-3 text-right transition-colors hover:border-neutral-600"
            >
              <div>
                <span className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500">
                  Next Principle
                </span>
                <span className="text-sm font-semibold text-neutral-100">{nextLesson.title}</span>
              </div>
              <span className="text-neutral-400">→</span>
            </Link>
          )}
        </div>
      </nav>
    </article>
  );
}
