import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { getAllCompositionLessons } from "@/data/photography/composition";
import { SafePhotographyImage } from "@/components/photography/SafePhotographyImage";
import { TrackCompletionBadge } from "@/components/learning/ProgressIndicator";

export default function CompositionHubPage() {
  const lessons = getAllCompositionLessons();

  return (
    <div className="flex flex-col flex-1">
      <PageHeader
        badge="Phase 5 · Visual Composition"
        title="Photography Composition Principles"
        description="Learn how framing geometry, leading lines, symmetry, negative space, golden proportions, and layered depth transform casual snapshots into deliberate visual storytelling."
      />

      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
        {/* Top Breadcrumb & Track Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-neutral-800 bg-[#161619] px-5 py-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-neutral-400">
            <Link href="/learn" className="hover:text-neutral-200 transition-colors">
              Learning Hub
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-white">Composition Principles (8)</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <Link
              href="/learn/genres"
              className="rounded-lg border border-neutral-700 bg-neutral-900 px-3 py-1.5 font-medium text-neutral-200 hover:border-amber-500/40 hover:text-amber-300 transition-colors"
            >
              Photo Genres
            </Link>
            <Link
              href="/learn/focus"
              className="rounded-lg border border-neutral-700 bg-neutral-900 px-3 py-1.5 font-medium text-neutral-200 hover:border-sky-500/40 hover:text-sky-300 transition-colors"
            >
              Focus &amp; AF →
            </Link>
            <Link
              href="/learn/quiz"
              className="rounded-lg bg-amber-500/15 border border-amber-500/30 px-3 py-1.5 font-semibold text-amber-300 hover:bg-amber-500/25 transition-colors"
            >
              Composition Quiz
            </Link>
          </div>
        </div>

        {/* Composition Cards Grid */}
        <section aria-labelledby="comp-grid-heading">
          <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="comp-grid-heading" className="text-xl font-bold text-white">
                8 Essential Composition Rules &amp; When to Break Them
              </h2>
              <p className="mt-1 text-sm text-neutral-400">
                Open any principle to inspect interactive grid overlays, perceptual reasoning, and a field exercise.
              </p>
            </div>
            <span className="text-xs font-mono text-neutral-500">
              {lessons.length} visual lessons
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {lessons.map((lesson) => (
              <Link
                key={lesson.slug}
                href={`/learn/composition/${lesson.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-800 bg-[#161619] transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-500/45 hover:shadow-xl hover:shadow-sky-950/10"
              >
                <div className="relative">
                  <SafePhotographyImage
                    src={lesson.visualExample.imageSrc}
                    alt={lesson.visualExample.altText}
                    aspectRatio="3/2"
                    fit="cover"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-sky-500/25 bg-sky-500/10 px-2.5 py-0.5 text-[10px] font-mono font-semibold uppercase tracking-wider text-sky-300">
                      {lesson.visualExample.overlayGuide !== "none"
                        ? "Interactive Overlay"
                        : "Visual Analysis"}
                    </span>
                    <TrackCompletionBadge lessonId={`composition:${lesson.slug}`} />
                  </div>

                  <h3 className="text-lg font-bold text-white transition-colors group-hover:text-sky-300">
                    {lesson.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-amber-400/85">
                    {lesson.subtitle}
                  </p>
                  <p className="mt-3 line-clamp-3 flex-1 text-xs leading-relaxed text-neutral-400">
                    {lesson.conceptExplanation}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-neutral-800/80 pt-3.5 text-xs">
                    <span className="font-mono text-neutral-500">
                      1 field assignment
                    </span>
                    <span className="font-semibold text-sky-400 transition-transform group-hover:translate-x-0.5">
                      Study Principle →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
