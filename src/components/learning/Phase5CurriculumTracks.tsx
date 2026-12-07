"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getPhase5CompletedLessons, getQuizScoresMap } from "@/lib/progress";
import { SafePhotographyImage } from "@/components/photography/SafePhotographyImage";

export function Phase5CurriculumTracks() {
  const [genreDone, setGenreDone] = useState(0);
  const [compDone, setCompDone] = useState(0);
  const [focusDone, setFocusDone] = useState(false);
  const [bestQuizPct, setBestQuizPct] = useState<number | null>(null);

  useEffect(() => {
    const sync = () => {
      const completed = getPhase5CompletedLessons();
      setGenreDone(completed.filter((id) => id.startsWith("genre:")).length);
      setCompDone(completed.filter((id) => id.startsWith("composition:")).length);
      setFocusDone(completed.includes("focus:focus-techniques"));

      const scores = Object.values(getQuizScoresMap());
      setBestQuizPct(
        scores.length > 0 ? Math.max(...scores.map((s) => s.percentage)) : null
      );
    };

    const frame = requestAnimationFrame(sync);
    window.addEventListener("shutterwise_progress_updated", sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("shutterwise_progress_updated", sync);
    };
  }, []);

  return (
    <section aria-labelledby="phase5-tracks-heading" className="space-y-5">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-sky-400">
            Visual Craft &amp; Discipline Tracks
          </span>
          <h2 id="phase5-tracks-heading" className="mt-1 text-2xl font-bold text-neutral-100">
            Genres, Composition, Focus &amp; Interactive Assessment
          </h2>
          <p className="mt-1 text-sm text-neutral-400">
            Put optical settings into practice across eight creative disciplines, interactive framing grids, autofocus systems, and image-based quizzes.
          </p>
        </div>
        <span className="text-xs font-mono text-neutral-500">4 Specialized Tracks</span>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Card 1: Genres */}
        <Link
          href="/learn/genres"
          className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-800 bg-[#161619] transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-500/45 hover:shadow-xl"
        >
          <SafePhotographyImage
            src="/images/photography/genres/landscape-photography.jpg"
            alt="Alpine mountains at dawn illustrating Landscape and Genre Photography track"
            aspectRatio="16/9"
            fit="cover"
          />
          <div className="flex flex-1 flex-col p-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-[11px] font-mono font-semibold uppercase tracking-wider text-amber-300">
                8 Disciplines
              </span>
              <span className="rounded-full border border-neutral-700 bg-neutral-900 px-2.5 py-0.5 text-[11px] font-mono text-neutral-300">
                {genreDone}/8 Completed
              </span>
            </div>
            <h3 className="text-xl font-bold text-white group-hover:text-amber-300 transition-colors">
              Photography Genres
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-400">
              Portrait, Landscape, Street, Wildlife, Macro, Architecture, Sports &amp; Food photography with environment-adaptive camera settings and practical exercises.
            </p>
            <div className="mt-4 flex items-center justify-between border-t border-neutral-800/80 pt-3.5 text-xs font-semibold text-amber-400">
              <span>Explore All 8 Genres</span>
              <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </div>
          </div>
        </Link>

        {/* Card 2: Composition */}
        <Link
          href="/learn/composition"
          className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-800 bg-[#161619] transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-500/45 hover:shadow-xl"
        >
          <SafePhotographyImage
            src="/images/photography/genres/architecture-photography.jpg"
            alt="Modern twilight glass museum showing leading lines and architectural framing composition"
            aspectRatio="16/9"
            fit="cover"
          />
          <div className="flex flex-1 flex-col p-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-[11px] font-mono font-semibold uppercase tracking-wider text-sky-300">
                8 Principles + Overlays
              </span>
              <span className="rounded-full border border-neutral-700 bg-neutral-900 px-2.5 py-0.5 text-[11px] font-mono text-neutral-300">
                {compDone}/8 Completed
              </span>
            </div>
            <h3 className="text-xl font-bold text-white group-hover:text-sky-300 transition-colors">
              Composition Principles
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-400">
              Rule of Thirds, Leading Lines, Symmetry, Framing, Negative Space, Golden Ratio, Depth Layering, and Visual Balance with toggleable grid guides.
            </p>
            <div className="mt-4 flex items-center justify-between border-t border-neutral-800/80 pt-3.5 text-xs font-semibold text-sky-400">
              <span>Study Visual Framing</span>
              <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </div>
          </div>
        </Link>

        {/* Card 3: Focus & Camera Techniques */}
        <Link
          href="/learn/focus"
          className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-800 bg-[#161619] transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/45 hover:shadow-xl"
        >
          <SafePhotographyImage
            src="/images/photography/genres/wildlife-photography.jpg"
            alt="Wild red fox isolated in clean bokeh illustrating autofocus tracking and subject separation"
            aspectRatio="16/9"
            fit="cover"
          />
          <div className="flex flex-1 flex-col p-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-mono font-semibold uppercase tracking-wider text-emerald-300">
                7 Core Mechanics
              </span>
              <span
                className={`rounded-full border px-2.5 py-0.5 text-[11px] font-mono ${
                  focusDone
                    ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                    : "border-neutral-700 bg-neutral-900 text-neutral-300"
                }`}
              >
                {focusDone ? "Module Completed" : "Interactive Guide"}
              </span>
            </div>
            <h3 className="text-xl font-bold text-white group-hover:text-emerald-300 transition-colors">
              Focus &amp; Camera Techniques
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-400">
              Single AF (AF-S), Continuous AF (AF-C), Manual Focus peaking, AF Area Points, Eye Tracking, Depth of Field levers, and Background Separation.
            </p>
            <div className="mt-4 flex items-center justify-between border-t border-neutral-800/80 pt-3.5 text-xs font-semibold text-emerald-400">
              <span>Master Focus Systems</span>
              <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </div>
          </div>
        </Link>

        {/* Card 4: Interactive Quiz */}
        <Link
          href="/learn/quiz"
          className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-800 bg-[#161619] transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-500/45 hover:shadow-xl"
        >
          <SafePhotographyImage
            src="/images/photography/genres/street-photography.jpg"
            alt="Golden afternoon street crosswalk commuters for visual recognition and genre testing"
            aspectRatio="16/9"
            fit="cover"
          />
          <div className="flex flex-1 flex-col p-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-[11px] font-mono font-semibold uppercase tracking-wider text-violet-300">
                15 Visual Questions
              </span>
              <span className="rounded-full border border-neutral-700 bg-neutral-900 px-2.5 py-0.5 text-[11px] font-mono text-emerald-300">
                {bestQuizPct !== null ? `Best Score: ${bestQuizPct}%` : "Instant Explanations"}
              </span>
            </div>
            <h3 className="text-xl font-bold text-white group-hover:text-violet-300 transition-colors">
              Interactive Photography Quiz
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-400">
              Test visual composition recognition, genre camera problem-solving, and autofocus decisions with instant explanations and topic breakdowns.
            </p>
            <div className="mt-4 flex items-center justify-between border-t border-neutral-800/80 pt-3.5 text-xs font-semibold text-violet-400">
              <span>Launch Assessment</span>
              <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </div>
          </div>
        </Link>
      </div>
    </section>
  );
}
