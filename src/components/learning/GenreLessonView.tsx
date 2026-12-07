import Link from "next/link";
import type { GenreLesson } from "@/types/photography";
import type { ResolvedVisualAsset } from "@/data/photography/visual-assets";
import { SafePhotographyImage } from "@/components/photography/SafePhotographyImage";
import { PhotographyLearningImage } from "@/components/photography/PhotographyLearningImage";
import { TrackLessonCompletionButton } from "@/components/learning/ProgressIndicator";

interface GenreLessonViewProps {
  lesson: GenreLesson;
  secondaryAsset: ResolvedVisualAsset | null;
  prevGenre: GenreLesson | null;
  nextGenre: GenreLesson | null;
}

const difficultyStyleMap: Record<GenreLesson["difficulty"], string> = {
  Beginner: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  "Beginner to Intermediate": "border-sky-500/30 bg-sky-500/10 text-sky-300",
  Intermediate: "border-amber-500/30 bg-amber-500/10 text-amber-300",
};

export function GenreLessonView({
  lesson,
  secondaryAsset,
  prevGenre,
  nextGenre,
}: GenreLessonViewProps) {
  const lessonId = `genre:${lesson.slug}`;
  const defaultMentorPrompt = encodeURIComponent(
    `I am studying ${lesson.title}. Help me troubleshoot camera settings and composition for my real lighting conditions.`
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
        <Link href="/learn/genres" className="hover:text-neutral-200 transition-colors">
          Photography Genres
        </Link>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-neutral-200">{lesson.title}</span>
      </nav>

      {/* Header & Overview */}
      <header className="mb-8 rounded-2xl border border-neutral-800 bg-[#161619] p-6 sm:p-8 shadow-md">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={`rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${difficultyStyleMap[lesson.difficulty]}`}
            >
              {lesson.difficulty}
            </span>
            <span className="rounded-full border border-neutral-700 bg-neutral-900/90 px-3 py-1 text-[11px] font-mono text-neutral-300">
              {lesson.estimatedMinutes} min lesson
            </span>
            <span className="rounded-full border border-amber-500/25 bg-amber-500/10 px-3 py-1 text-[11px] font-mono text-amber-300">
              Genre Guide
            </span>
          </div>
          <TrackLessonCompletionButton lessonId={lessonId} label="Mark Genre Completed" />
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          {lesson.title}
        </h1>
        <p className="mt-2 text-base font-medium text-amber-400/90 sm:text-lg">
          {lesson.subtitle}
        </p>
        <p className="mt-4 text-sm leading-relaxed text-neutral-300 sm:text-base">
          {lesson.definition}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-neutral-800/80 pt-5">
          <Link
            href={`/chat?prompt=${defaultMentorPrompt}`}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-amber-500 px-4 py-2 text-xs font-semibold text-neutral-950 transition-colors hover:bg-amber-400"
          >
            Ask AI Mentor About {lesson.title}
          </Link>
          <Link
            href="/calculator"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-neutral-700 bg-neutral-900 px-4 py-2 text-xs font-semibold text-neutral-200 transition-colors hover:border-neutral-500 hover:text-white"
          >
            Open Exposure Calculator
          </Link>
        </div>
      </header>

      {/* Primary Visual Showcase */}
      <section aria-labelledby="genre-visual-heading" className="mb-10 space-y-5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="genre-visual-heading" className="text-lg font-bold text-white">
            Visual Reference &amp; Characteristics
          </h2>
          <Link
            href="/learn/genres"
            className="text-xs font-medium text-amber-400 hover:text-amber-300 transition-colors"
          >
            All 8 Genres →
          </Link>
        </div>

        <SafePhotographyImage
          src={lesson.primaryImagePath}
          alt={lesson.primaryImageAlt}
          caption={lesson.primaryImageCaption}
          attribution={lesson.attributionLabel}
          aspectRatio="3/2"
          fit="cover"
          priority
        />

        {secondaryAsset && (
          <div className="pt-2">
            <PhotographyLearningImage
              asset={secondaryAsset}
              badge="Related Optical Concept"
            />
          </div>
        )}

        {/* Key Characteristics */}
        <div className="rounded-2xl border border-neutral-800 bg-[#161619] p-6">
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-amber-400">
            Defining Visual &amp; Technical Characteristics
          </h3>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {lesson.keyCharacteristics.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 rounded-xl border border-neutral-800/80 bg-[#121215] p-3.5 text-sm leading-relaxed text-neutral-200"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-500/15 font-mono text-[11px] font-bold text-amber-400">
                  {idx + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Environment-Dependent Camera Settings */}
      <section aria-labelledby="environment-settings-heading" className="mb-10">
        <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="environment-settings-heading" className="text-lg font-bold text-white">
              Environment-Dependent Starting Settings
            </h2>
            <p className="mt-1 text-xs text-neutral-400">
              Camera settings always depend on available light, distance, and subject speed—never one fixed universal preset.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {lesson.environmentSettings.map((env, idx) => (
            <div
              key={idx}
              className="flex flex-col rounded-2xl border border-neutral-800 bg-[#161619] p-5 shadow-sm"
            >
              <span className="mb-3 inline-flex w-fit rounded-lg border border-sky-500/25 bg-sky-500/10 px-2.5 py-1 text-[11px] font-semibold text-sky-300">
                Scenario {idx + 1}
              </span>
              <h3 className="text-sm font-bold text-white">{env.condition}</h3>

              <dl className="mt-4 grid grid-cols-3 gap-2 rounded-xl border border-neutral-800/80 bg-[#111114] p-3 text-center">
                <div>
                  <dt className="text-[10px] font-mono uppercase tracking-wider text-neutral-500">
                    Aperture
                  </dt>
                  <dd className="mt-0.5 text-xs font-semibold text-amber-300">{env.aperture}</dd>
                </div>
                <div className="border-x border-neutral-800 px-1">
                  <dt className="text-[10px] font-mono uppercase tracking-wider text-neutral-500">
                    Shutter
                  </dt>
                  <dd className="mt-0.5 text-xs font-semibold text-sky-300">{env.shutterSpeed}</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-mono uppercase tracking-wider text-neutral-500">
                    ISO
                  </dt>
                  <dd className="mt-0.5 text-xs font-semibold text-emerald-300">{env.iso}</dd>
                </div>
              </dl>

              <p className="mt-4 text-xs leading-relaxed text-neutral-300">
                <strong className="text-neutral-200">Why environment shifts this: </strong>
                {env.whyItDependsOnEnvironment}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Equipment, Lighting & Composition Considerations */}
      <section aria-labelledby="craft-pillars-heading" className="mb-10">
        <h2 id="craft-pillars-heading" className="mb-4 text-lg font-bold text-white">
          Equipment, Lighting &amp; Composition Guidelines
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-neutral-800 bg-[#161619] p-5">
            <h3 className="mb-3 text-sm font-bold text-amber-300">Equipment &amp; Optics</h3>
            <ul className="space-y-2.5 text-xs leading-relaxed text-neutral-300">
              {lesson.equipmentConsiderations.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-neutral-800 bg-[#161619] p-5">
            <h3 className="mb-3 text-sm font-bold text-sky-300">Lighting Awareness</h3>
            <ul className="space-y-2.5 text-xs leading-relaxed text-neutral-300">
              {lesson.lightingConsiderations.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-neutral-800 bg-[#161619] p-5">
            <h3 className="mb-3 text-sm font-bold text-emerald-300">Composition Strategy</h3>
            <ul className="space-y-2.5 text-xs leading-relaxed text-neutral-300">
              {lesson.compositionConsiderations.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Common Mistakes & Corrections */}
      <section aria-labelledby="mistakes-heading" className="mb-10">
        <h2 id="mistakes-heading" className="mb-4 text-lg font-bold text-white">
          Common Pitfalls &amp; How to Fix Them
        </h2>
        <div className="space-y-3">
          {lesson.commonMistakes.map((pair, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 gap-4 rounded-2xl border border-neutral-800 bg-[#161619] p-5 md:grid-cols-2"
            >
              <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-4">
                <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-rose-400">
                  Common Mistake
                </span>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-200">{pair.mistake}</p>
              </div>
              <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
                <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-emerald-400">
                  Practical Fix
                </span>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-200">{pair.correction}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Practical Photography Exercise */}
      <section
        aria-labelledby="exercise-heading"
        className="mb-10 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-amber-500/10 via-[#161619] to-[#141417] p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full border border-amber-500/40 bg-amber-500/15 px-3 py-1 text-[11px] font-mono font-semibold uppercase tracking-wider text-amber-300">
            Hands-On Field Assignment
          </span>
          <TrackLessonCompletionButton lessonId={lessonId} label="Mark Genre Completed" />
        </div>
        <h2 id="exercise-heading" className="mt-4 text-xl font-bold text-white">
          {lesson.practicalExercise.title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-neutral-300">
          <strong className="text-neutral-100">Objective: </strong>
          {lesson.practicalExercise.objective}
        </p>

        <ol className="mt-5 space-y-2.5">
          {lesson.practicalExercise.steps.map((step, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 rounded-xl border border-neutral-800/80 bg-[#121215]/90 p-3.5 text-sm text-neutral-200"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-500/20 font-mono text-xs font-bold text-amber-300">
                {idx + 1}
              </span>
              <span className="leading-relaxed">{step}</span>
            </li>
          ))}
        </ol>

        <div className="mt-5 rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-4 text-xs leading-relaxed text-emerald-200">
          <strong className="uppercase tracking-wider text-emerald-300">Success Check: </strong>
          {lesson.practicalExercise.successCriteria}
        </div>
      </section>

      {/* AI Mentor Contextual Prompts */}
      <section aria-labelledby="ai-mentor-heading" className="mb-10 rounded-2xl border border-neutral-800 bg-[#161619] p-6">
        <h2 id="ai-mentor-heading" className="text-base font-bold text-white">
          Ask the ShutterWise AI Photography Mentor
        </h2>
        <p className="mt-1 text-xs text-neutral-400">
          Open a guided conversation tailored to {lesson.title} inside the AI Chat Workbench.
        </p>
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          {lesson.suggestedAiPrompts.map((prompt, idx) => (
            <Link
              key={idx}
              href={`/chat?prompt=${encodeURIComponent(prompt)}`}
              className="group flex flex-col justify-between rounded-xl border border-neutral-800 bg-[#121215] p-4 text-xs leading-relaxed text-neutral-200 transition-all hover:border-amber-500/40 hover:bg-neutral-900"
            >
              <span>“{prompt}”</span>
              <span className="mt-3 font-semibold text-amber-400 group-hover:text-amber-300">
                Open in AI Chat →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Genre Navigation Footer */}
      <nav
        aria-label="Genre pagination"
        className="flex flex-col gap-3 border-t border-neutral-800 pt-6 sm:flex-row sm:items-center sm:justify-between"
      >
        {prevGenre ? (
          <Link
            href={`/learn/genres/${prevGenre.slug}`}
            className="flex items-center gap-3 rounded-xl border border-neutral-800 bg-[#161619] px-4 py-3 text-left transition-colors hover:border-neutral-600"
          >
            <span className="text-neutral-400">←</span>
            <div>
              <span className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500">
                Previous Genre
              </span>
              <span className="text-sm font-semibold text-neutral-100">{prevGenre.title}</span>
            </div>
          </Link>
        ) : (
          <Link
            href="/learn/genres"
            className="inline-flex items-center gap-2 rounded-xl border border-neutral-800 bg-[#161619] px-4 py-3 text-xs font-semibold text-neutral-300 hover:border-neutral-600"
          >
            ← Back to Genres Index
          </Link>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/learn/composition"
            className="rounded-xl border border-neutral-800 bg-[#161619] px-4 py-3 text-xs font-semibold text-neutral-300 transition-colors hover:border-amber-500/40 hover:text-amber-300"
          >
            Explore Composition →
          </Link>
          {nextGenre && (
            <Link
              href={`/learn/genres/${nextGenre.slug}`}
              className="flex items-center gap-3 rounded-xl border border-neutral-800 bg-[#161619] px-4 py-3 text-right transition-colors hover:border-neutral-600"
            >
              <div>
                <span className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500">
                  Next Genre
                </span>
                <span className="text-sm font-semibold text-neutral-100">{nextGenre.title}</span>
              </div>
              <span className="text-neutral-400">→</span>
            </Link>
          )}
        </div>
      </nav>
    </article>
  );
}
