"use client";

import { useState } from "react";
import Link from "next/link";
import type { FocusTechniqueLesson, FocusSlug } from "@/types/photography";
import type { ResolvedVisualAsset } from "@/data/photography/visual-assets";
import { SafePhotographyImage } from "@/components/photography/SafePhotographyImage";
import { PhotographyLearningImage } from "@/components/photography/PhotographyLearningImage";
import { TrackLessonCompletionButton } from "@/components/learning/ProgressIndicator";

interface FocusGuideViewProps {
  techniques: readonly FocusTechniqueLesson[];
  supportingAssets: ResolvedVisualAsset[];
}

export function FocusGuideView({ techniques, supportingAssets }: FocusGuideViewProps) {
  const [selectedSlug, setSelectedSlug] = useState<FocusSlug>("single-autofocus");
  const activeTechnique =
    techniques.find((t) => t.slug === selectedSlug) ?? techniques[0];

  const slideVisual = activeTechnique.visualExample?.imageSrc.includes("Aperture shutter") ?? false;

  return (
    <div className="space-y-10">
      {/* Top Breadcrumb & Track Status */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-neutral-800 bg-[#161619] px-5 py-4">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-neutral-400">
          <Link href="/learn" className="hover:text-neutral-200 transition-colors">
            Learning Hub
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-white">Focus &amp; Camera Techniques</span>
        </nav>

        <div className="flex flex-wrap items-center gap-3">
          <TrackLessonCompletionButton
            lessonId="focus:focus-techniques"
            label="Mark Focus Module Completed"
          />
        </div>
      </div>

      {/* Quick Autofocus Selector Matrix */}
      <section aria-labelledby="focus-selector-heading" className="rounded-2xl border border-neutral-800 bg-[#161619] p-6">
        <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="focus-selector-heading" className="text-lg font-bold text-white">
              Interactive Focus Mode &amp; Depth Explorer
            </h2>
            <p className="mt-1 text-xs text-neutral-400">
              Select any of the seven focus systems and optical techniques below to inspect mechanics, field scenarios, and when to switch modes.
            </p>
          </div>
          <span className="text-[11px] font-mono text-neutral-500">
            {techniques.length} techniques covered
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Focus techniques selector"
          className="flex flex-wrap gap-2"
        >
          {techniques.map((tech) => {
            const isSelected = tech.slug === activeTechnique.slug;
            return (
              <button
                key={tech.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedSlug(tech.slug)}
                className={`min-h-[40px] rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
                  isSelected
                    ? "border-amber-500 bg-amber-500 text-neutral-950 shadow-sm"
                    : "border-neutral-800 bg-[#121215] text-neutral-300 hover:border-neutral-600 hover:text-white"
                }`}
              >
                {tech.title}
              </button>
            );
          })}
        </div>

        {/* Focused Spotlight Panel */}
        <div
          role="tabpanel"
          aria-label={activeTechnique.title}
          className="mt-6 grid grid-cols-1 gap-6 border-t border-neutral-800 pt-6 lg:grid-cols-12"
        >
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-300">
                {activeTechnique.cameraModeBadge}
              </span>
              <h3 className="text-xl font-bold text-white">{activeTechnique.title}</h3>
            </div>

            <p className="text-sm leading-relaxed text-neutral-200">
              {activeTechnique.summary}
            </p>

            <div className="rounded-xl border border-neutral-800 bg-[#121215] p-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">
                Optical &amp; Sensor Mechanics
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-neutral-300">
                {activeTechnique.howItWorks}
              </p>
            </div>

            <div>
              <h4 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-sky-300">
                Ideal Field Use Cases
              </h4>
              <ul className="space-y-2 text-xs leading-relaxed text-neutral-300">
                {activeTechnique.idealUseCases.map((useCase, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                    <span>{useCase}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Practical Scenario Card */}
            <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 space-y-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-300">
                Practical Field Recipe
              </span>
              <p className="text-xs font-semibold text-white">
                Scenario: {activeTechnique.practicalExample.scenario}
              </p>
              <p className="text-xs font-mono text-amber-200">
                Recommended Setup: {activeTechnique.practicalExample.recommendedSettings}
              </p>
              <p className="text-xs leading-relaxed text-neutral-200">
                Pro Tip: {activeTechnique.practicalExample.techniqueTip}
              </p>
            </div>

            {/* When to Avoid Warning */}
            <div className="rounded-xl border border-rose-500/25 bg-rose-500/5 p-4 text-xs leading-relaxed text-neutral-300">
              <strong className="uppercase tracking-wider text-rose-400">When to Switch Modes: </strong>
              {activeTechnique.whenToAvoid}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href={`/chat?prompt=${encodeURIComponent(activeTechnique.suggestedAiPrompt)}`}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-amber-500 px-4 py-2 text-xs font-semibold text-neutral-950 transition-colors hover:bg-amber-400"
              >
                Ask AI Mentor About This Mode
              </Link>
              <Link
                href="/calculator"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-neutral-700 bg-neutral-900 px-4 py-2 text-xs font-semibold text-neutral-200 transition-colors hover:border-neutral-500"
              >
                Check Depth / Exposure in Calculator
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            {activeTechnique.visualExample && (
              <SafePhotographyImage
                key={activeTechnique.visualExample.imageSrc}
                src={activeTechnique.visualExample.imageSrc}
                alt={activeTechnique.visualExample.altText}
                caption={activeTechnique.visualExample.caption}
                aspectRatio={slideVisual ? "4/3" : "3/2"}
                fit={slideVisual ? "contain" : "cover"}
              />
            )}
          </div>
        </div>
      </section>

      {/* Side-by-Side AF Comparison Matrix Table */}
      <section aria-labelledby="af-comparison-heading" className="rounded-2xl border border-neutral-800 bg-[#161619] p-6">
        <h2 id="af-comparison-heading" className="text-lg font-bold text-white">
          Quick Reference: Which Focus Mode Fits Your Scene?
        </h2>
        <p className="mt-1 text-xs text-neutral-400">
          Every entry below is also selectable in the interactive spotlight tabs above.
        </p>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-neutral-800 text-[11px] font-mono uppercase tracking-wider text-neutral-400">
                <th className="py-3 pr-4">Technique / Mode</th>
                <th className="py-3 px-4">Badge</th>
                <th className="py-3 px-4">Best For</th>
                <th className="py-3 pl-4">Switch Away When</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800/70">
              {techniques.map((tech) => (
                <tr
                  key={tech.slug}
                  className="hover:bg-neutral-900/50 transition-colors"
                >
                  <td className="py-3.5 pr-4 font-semibold text-white">
                    <button
                      type="button"
                      onClick={() => setSelectedSlug(tech.slug)}
                      className="text-left hover:text-amber-400 transition-colors underline decoration-neutral-700 underline-offset-4"
                    >
                      {tech.title}
                    </button>
                  </td>
                  <td className="py-3.5 px-4 font-mono text-[11px] text-emerald-300">
                    {tech.cameraModeBadge}
                  </td>
                  <td className="py-3.5 px-4 text-neutral-300">
                    {tech.idealUseCases[0]}
                  </td>
                  <td className="py-3.5 pl-4 text-neutral-400">
                    {tech.whenToAvoid}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Optical Supporting Deck Diagrams */}
      {supportingAssets.length > 0 && (
        <section aria-labelledby="focus-visual-diagrams-heading" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 id="focus-visual-diagrams-heading" className="text-lg font-bold text-white">
                Optical Reference Visuals: Separation &amp; Focal Compression
              </h2>
              <p className="mt-1 text-xs text-neutral-400">
                Pair aperture opening diameter with focal length and subject-to-background distance to control sharpness layers accurately.
              </p>
            </div>
            <Link
              href="/learn/quiz"
              className="rounded-xl bg-amber-500/15 border border-amber-500/35 px-3.5 py-2 text-xs font-semibold text-amber-300 hover:bg-amber-500/25 transition-colors"
            >
              Verify Mastery in Quiz →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {supportingAssets.map((asset) => (
              <PhotographyLearningImage key={asset.id} asset={asset} compact />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
