import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { SafePhotographyImage } from "@/components/photography/SafePhotographyImage";
import {
  Phase6CompletionBadge,
  Phase6HubProgressBanner,
} from "@/components/learning/ProgressIndicator";
import { LightingAiMentorCard } from "@/components/lighting/LightingPageChrome";

export const metadata: Metadata = {
  title: "Lighting Mastery — ShutterWise AI",
  description:
    "Understand natural and artificial lighting, master lighting direction, experiment with modifiers, simulate 2D studio setups, and control flash & color temperature.",
};

interface LightingTrackCard {
  href: string;
  itemId: string;
  tag: string;
  title: string;
  description: string;
  accentClass: string;
  badgeText: string;
}

const LIGHTING_LESSONS: readonly LightingTrackCard[] = [
  {
    href: "/learn/lighting/fundamentals",
    itemId: "lighting:fundamentals",
    tag: "Core Optics",
    title: "Lighting Fundamentals & Directions",
    description:
      "6 properties of light, Hard vs Soft source-size physics, and interactive diagrams for all 10 lighting directions.",
    accentClass: "hover:border-amber-500/45",
    badgeText: "10 Directions + Diagrams",
  },
  {
    href: "/learn/lighting/natural-light",
    itemId: "lighting:natural-light",
    tag: "Available Sun",
    title: "Natural Lighting Mastery",
    description:
      "Golden Hour, Blue Hour, harsh Midday sun control, Overcast diffusion, Window light, and a 4-scene home exercise.",
    accentClass: "hover:border-sky-500/45",
    badgeText: "5 Natural Environments",
  },
  {
    href: "/learn/lighting/artificial-light",
    itemId: "lighting:artificial-light",
    tag: "Studio Hardware",
    title: "Artificial Light Sources & Gear",
    description:
      "Speedlights, studio strobes, continuous LEDs, ring lights, umbrellas, softboxes, grids, snoots, and barn doors.",
    accentClass: "hover:border-emerald-500/45",
    badgeText: "11 Tools Covered",
  },
  {
    href: "/learn/lighting/modifiers",
    itemId: "lighting:modifiers",
    tag: "Interactive Lab",
    title: "Light Modifiers & Control",
    description:
      "Compare softboxes, umbrellas, reflectors, diffusers, grids, snoots, and beauty dishes with spread & distance caveats.",
    accentClass: "hover:border-violet-500/45",
    badgeText: "7 Modifiers",
  },
  {
    href: "/learn/lighting/simulator",
    itemId: "lighting:simulator",
    tag: "2D Studio Lab",
    title: "Interactive 2D Lighting Simulator",
    description:
      "Adjust direction, distance falloff, hard/soft quality, intensity slider, Kelvin tint, and bounce reflector live.",
    accentClass: "hover:border-amber-500/60",
    badgeText: "Live Conceptual Lab",
  },
  {
    href: "/learn/lighting/portrait-setups",
    itemId: "lighting:portrait-setups",
    tag: "Studio & Window",
    title: "Portrait Lighting Setups",
    description:
      "Step-by-step One-Light patterns (Rembrandt, Loop, Butterfly, Split) and Multi-Light roles (Key, Fill, Hair, Background).",
    accentClass: "hover:border-sky-500/45",
    badgeText: "One & Multi-Light Diagrams",
  },
  {
    href: "/learn/lighting/genres",
    itemId: "lighting:genres",
    tag: "Cross-Genre",
    title: "Lighting Across 8 Photo Genres",
    description:
      "Tailored lighting angles, challenges, and field habits extending all 8 Phase 5 photography disciplines.",
    accentClass: "hover:border-emerald-500/45",
    badgeText: "8 Genre Guides",
  },
  {
    href: "/learn/lighting/white-balance",
    itemId: "lighting:white-balance",
    tag: "Kelvin Color Lab",
    title: "Color Temperature & White Balance",
    description:
      "Explore 1,800K–9,000K interactive warm-to-cool previews alongside Daylight, Cloudy, Shade, Tungsten & Custom presets.",
    accentClass: "hover:border-amber-500/45",
    badgeText: "Live Kelvin Slider",
  },
  {
    href: "/learn/lighting/flash",
    itemId: "lighting:flash",
    tag: "Strobe Control",
    title: "Flash Photography Fundamentals",
    description:
      "TTL vs Manual flash, bounce vs direct, FEC, flash sync speed limits, High-Speed Sync, and shutter-vs-aperture control.",
    accentClass: "hover:border-violet-500/45",
    badgeText: "Sync & Bounce Laws",
  },
];

const AI_SECTION_PROMPTS = [
  "How can I improve the lighting in my portrait?",
  "Which lighting setup should I use for food photography?",
  "How do I avoid harsh shadows?",
  "Explain Rembrandt lighting.",
  "How can I use window light effectively?",
  "Which modifier should I use for soft lighting?",
] as const;

export default function LightingMasteryHubPage() {
  return (
    <div className="flex flex-col flex-1">
      <PageHeader
        badge="Phase 6 · Lighting Mastery"
        title="Lighting Mastery — Learn to Control Light"
        description="Understand natural and artificial lighting, master lighting direction, experiment with modifiers, simulate 2D studio setups, and create intentional cinematic photographs."
      />

      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
        {/* Progress Tracker */}
        <Phase6HubProgressBanner />

        {/* Featured Interactive Labs, Challenges & Assessment */}
        <section aria-labelledby="featured-labs-heading" className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Link
            href="/learn/lighting/simulator"
            className="group flex flex-col overflow-hidden rounded-2xl border border-amber-500/35 bg-[#161619] transition-all hover:-translate-y-0.5 hover:border-amber-400 hover:shadow-xl"
          >
            <SafePhotographyImage
              src="/images/photography/lighting/softbox-studio-setup.jpg"
              alt="Studio octagonal softbox illuminating seated model illustrating interactive lighting control"
              aspectRatio="16/9"
              fit="cover"
            />
            <div className="p-5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full border border-amber-500/40 bg-amber-500/15 px-3 py-1 text-[11px] font-mono font-bold text-amber-300">
                  2D Interactive Lab
                </span>
                <Phase6CompletionBadge itemId="lighting:simulator" />
              </div>
              <h2 id="featured-labs-heading" className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                2D Lighting Studio Simulator →
              </h2>
              <p className="text-xs leading-relaxed text-neutral-300">
                Experiment interactively with direction, inverse-square distance falloff, hard vs. soft size, intensity, Kelvin tint, and reflector fill.
              </p>
            </div>
          </Link>

          <Link
            href="/learn/lighting/challenges"
            className="group flex flex-col overflow-hidden rounded-2xl border border-emerald-500/35 bg-[#161619] transition-all hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-xl"
          >
            <SafePhotographyImage
              src="/images/photography/lighting/reflector-fill-setup.jpg"
              alt="Outdoor shade portrait bounce setup illustrating practical hands-on lighting challenges"
              aspectRatio="16/9"
              fit="cover"
            />
            <div className="p-5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full border border-emerald-500/40 bg-emerald-500/15 px-3 py-1 text-[11px] font-mono font-bold text-emerald-300">
                  Field Practice (8)
                </span>
                <span className="text-[11px] font-mono text-neutral-400">
                  Persistent Checklists
                </span>
              </div>
              <h2 className="text-lg font-bold text-white group-hover:text-emerald-300 transition-colors">
                8 Practical Lighting Challenges →
              </h2>
              <p className="text-xs leading-relaxed text-neutral-300">
                Shoot window portraits, side-light texture, hard vs. soft parchment tests, silhouettes, and golden hour bounce exercises.
              </p>
            </div>
          </Link>

          <Link
            href="/learn/lighting/quiz"
            className="group flex flex-col overflow-hidden rounded-2xl border border-violet-500/35 bg-[#161619] transition-all hover:-translate-y-0.5 hover:border-violet-400 hover:shadow-xl"
          >
            <SafePhotographyImage
              src="/images/photography/lighting/backlighting-silhouette.jpg"
              alt="Dramatic golden sunset silhouette rim light for lighting quiz and visual analysis"
              aspectRatio="16/9"
              fit="cover"
            />
            <div className="p-5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full border border-violet-500/40 bg-violet-500/15 px-3 py-1 text-[11px] font-mono font-bold text-violet-300">
                  18-Question Quiz
                </span>
                <span className="text-[11px] font-mono text-neutral-400">
                  9 Categories
                </span>
              </div>
              <h2 className="text-lg font-bold text-white group-hover:text-violet-300 transition-colors">
                Interactive Lighting Quiz →
              </h2>
              <p className="text-xs leading-relaxed text-neutral-300">
                Filter across light behavior, portrait setups, modifiers, Kelvin color casts, and flash sync mechanics with instant score breakdown.
              </p>
            </div>
          </Link>
        </section>

        {/* All 9 Core Learning Modules Grid */}
        <section aria-labelledby="all-lighting-modules-heading" className="space-y-5">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="all-lighting-modules-heading" className="text-2xl font-bold text-white">
                9 Lighting Mastery Learning Modules
              </h2>
              <p className="mt-1 text-sm text-neutral-400">
                Work step-by-step from fundamental physics through portrait diagrams, Kelvin tuning, and flash sync mechanics.
              </p>
            </div>
            <Link
              href="/learn"
              className="text-xs font-semibold text-neutral-300 hover:text-white transition-colors"
            >
              ← Return to Full Learning Hub
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {LIGHTING_LESSONS.map((mod) => (
              <Link
                key={mod.itemId}
                href={mod.href}
                className={`group flex flex-col justify-between rounded-2xl border border-neutral-800 bg-[#161619] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl ${mod.accentClass}`}
              >
                <div>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-neutral-700 bg-neutral-900 px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider text-neutral-300">
                      {mod.tag}
                    </span>
                    <Phase6CompletionBadge itemId={mod.itemId} />
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                    {mod.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-neutral-400 sm:text-sm">
                    {mod.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-neutral-800/80 pt-3.5 text-xs">
                  <span className="font-mono text-neutral-500">{mod.badgeText}</span>
                  <span className="font-semibold text-amber-400 group-hover:translate-x-0.5 transition-transform">
                    Open Module →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* AI Lighting Mentor Questions */}
        <LightingAiMentorCard
          topicTitle="Any Lighting Situation"
          prompts={AI_SECTION_PROMPTS}
        />
      </div>
    </div>
  );
}
