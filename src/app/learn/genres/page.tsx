import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { getAllGenreLessons } from "@/data/photography/genres";
import { SafePhotographyImage } from "@/components/photography/SafePhotographyImage";
import { TrackCompletionBadge } from "@/components/learning/ProgressIndicator";

export default function PhotographyGenresHubPage() {
  const genres = getAllGenreLessons();

  return (
    <div className="flex flex-col flex-1">
      <PageHeader
        badge="Phase 5 · Genres Curriculum"
        title="Photography Genres & Field Practice"
        description="Explore eight core photography disciplines with environment-responsive camera starting baselines, lighting strategy, real photographic examples, and hands-on field assignments."
      />

      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
        {/* Top Breadcrumb & Track Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-neutral-800 bg-[#161619] px-5 py-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-neutral-400">
            <Link href="/learn" className="hover:text-neutral-200 transition-colors">
              Learning Hub
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-white">Photography Genres (8)</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <Link
              href="/learn/composition"
              className="rounded-lg border border-neutral-700 bg-neutral-900 px-3 py-1.5 font-medium text-neutral-200 hover:border-amber-500/40 hover:text-amber-300 transition-colors"
            >
              Composition Rules →
            </Link>
            <Link
              href="/learn/focus"
              className="rounded-lg border border-neutral-700 bg-neutral-900 px-3 py-1.5 font-medium text-neutral-200 hover:border-amber-500/40 hover:text-amber-300 transition-colors"
            >
              Focus &amp; AF →
            </Link>
            <Link
              href="/learn/quiz"
              className="rounded-lg bg-amber-500/15 border border-amber-500/30 px-3 py-1.5 font-semibold text-amber-300 hover:bg-amber-500/25 transition-colors"
            >
              Take Interactive Quiz
            </Link>
          </div>
        </div>

        {/* Genre Grid */}
        <section aria-labelledby="genres-grid-heading">
          <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="genres-grid-heading" className="text-xl font-bold text-white">
                8 Core Photography Disciplines
              </h2>
              <p className="mt-1 text-sm text-neutral-400">
                Select any genre to examine how subject motion, lighting environment, and optical depth change camera decisions.
              </p>
            </div>
            <span className="text-xs font-mono text-neutral-500">
              {genres.length} comprehensive modules
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {genres.map((genre) => (
              <Link
                key={genre.slug}
                href={`/learn/genres/${genre.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-800 bg-[#161619] transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-500/45 hover:shadow-xl hover:shadow-amber-950/10"
              >
                <div className="relative">
                  <SafePhotographyImage
                    src={genre.primaryImagePath}
                    alt={genre.primaryImageAlt}
                    aspectRatio="3/2"
                    fit="cover"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded-full border border-neutral-700 bg-neutral-900 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-neutral-300">
                        {genre.difficulty}
                      </span>
                      <span className="text-[11px] font-mono text-neutral-400">
                        {genre.estimatedMinutes} min
                      </span>
                    </div>
                    <TrackCompletionBadge lessonId={`genre:${genre.slug}`} />
                  </div>

                  <h3 className="text-lg font-bold text-white transition-colors group-hover:text-amber-300">
                    {genre.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-amber-400/85">
                    {genre.subtitle}
                  </p>
                  <p className="mt-3 line-clamp-3 flex-1 text-xs leading-relaxed text-neutral-400">
                    {genre.definition}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-neutral-800/80 pt-3.5 text-xs">
                    <span className="font-mono text-neutral-500">
                      {genre.environmentSettings.length} light scenarios
                    </span>
                    <span className="font-semibold text-amber-400 transition-transform group-hover:translate-x-0.5">
                      Open Lesson →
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
