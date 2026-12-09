import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { SafePhotographyImage } from "@/components/photography/SafePhotographyImage";
import { ARTIFICIAL_LIGHT_ITEMS } from "@/data/lighting/natural-artificial";
import {
  LightingAiMentorCard,
  LightingBottomNav,
  LightingBreadcrumbBar,
} from "@/components/lighting/LightingPageChrome";

export const metadata: Metadata = {
  title: "Artificial Lighting Sources & Shapers — ShutterWise AI",
  description:
    "Compare speedlights, studio strobes, continuous LED lights, ring lights, softboxes, umbrellas, reflectors, diffusers, grids, snoots, and barn doors.",
};

export default function ArtificialLightingPage() {
  const lightSources = ARTIFICIAL_LIGHT_ITEMS.filter((i) => i.category === "light-source");
  const shapers = ARTIFICIAL_LIGHT_ITEMS.filter((i) => i.category === "shaper-modifier");

  return (
    <div className="flex flex-col flex-1">
      <PageHeader
        badge="Phase 6 · Module 3"
        title="Artificial Lighting & Light Control Gear"
        description="Understand when to reach for hot-shoe speedlights, high-powered studio strobes, continuous LEDs, softboxes, reflectors, and directional grids."
      />

      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-12">
        <LightingBreadcrumbBar
          currentTitle="Artificial Lighting"
          itemId="lighting:artificial-light"
        />

        {/* Visual Gear Setup Pair */}
        <section aria-labelledby="setup-photos-heading" className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-wider text-amber-400">
              Powered Strobe + Octagonal Softbox Staging
            </span>
            <SafePhotographyImage
              src="/images/photography/lighting/softbox-studio-setup.jpg"
              alt="Stand-mounted octagonal softbox illuminating a studio sitter on a stool before dark seamless backdrop"
              caption="Studio strobe mounted behind an octagonal softbox enclosing stray bounce while keeping soft directional modeling across the model."
              aspectRatio="3/2"
              fit="cover"
            />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-wider text-emerald-400">
              Passive Reflector Redirecting Available Light
            </span>
            <SafePhotographyImage
              src="/images/photography/lighting/reflector-fill-setup.jpg"
              alt="Assistant outdoors under tree shade bouncing silver-white collapsible reflector upward onto subject"
              caption="Before adding extra strobes, collapsible reflectors bounce ambient sky or sunlight cheaply right into deep chin and eye shadows."
              aspectRatio="3/2"
              fit="cover"
            />
          </div>
        </section>

        {/* Light Sources (4) */}
        <section aria-labelledby="sources-heading" className="space-y-5">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-amber-400">
              Part A · Powered Emitters
            </span>
            <h2 id="sources-heading" className="mt-1 text-2xl font-bold text-white">
              Primary Artificial Light Sources
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {lightSources.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-neutral-800 bg-[#161619] p-6 space-y-4"
              >
                <div className="space-y-2.5">
                  <span className="inline-flex rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-mono uppercase text-amber-300">
                    Light Emitter
                  </span>
                  <h3 className="text-lg font-bold text-white">{item.name}</h3>
                  <p className="text-xs leading-relaxed text-neutral-300">{item.whatItIs}</p>
                  <p className="rounded-xl border border-neutral-800 bg-[#121215] p-3 text-xs leading-relaxed text-neutral-300">
                    <strong className="text-sky-300">How it works: </strong>
                    {item.howItWorks}
                  </p>
                  <p className="text-xs text-neutral-400">
                    <strong className="text-neutral-200">Best time to use: </strong>
                    {item.whenToUse}
                  </p>
                </div>

                <div className="space-y-2 border-t border-neutral-800 pt-3 text-xs">
                  <p className="text-emerald-300">
                    <strong>Strengths:</strong> {item.advantages.join(" · ")}
                  </p>
                  <p className="text-rose-300">
                    <strong>Limitations:</strong> {item.limitations.join(" · ")}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Modifiers & Shaping Tools (7) */}
        <section aria-labelledby="tools-heading" className="space-y-5">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-sky-400">
              Part B · Modifiers &amp; Beam Control
            </span>
            <h2 id="tools-heading" className="mt-1 text-2xl font-bold text-white">
              Light Modifiers, Diffusers &amp; Shaping Tools
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {shapers.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-neutral-800 bg-[#161619] p-5 space-y-4"
              >
                <div className="space-y-2">
                  <span className="inline-flex rounded-full border border-sky-500/30 bg-sky-500/10 px-2.5 py-0.5 text-[10px] font-mono uppercase text-sky-300">
                    Shaper / Control
                  </span>
                  <h3 className="text-base font-bold text-white">{item.name}</h3>
                  <p className="text-xs leading-relaxed text-neutral-300">{item.whatItIs}</p>
                  <p className="text-xs leading-relaxed text-neutral-400">{item.howItWorks}</p>
                </div>

                <div className="space-y-2 border-t border-neutral-800 pt-3 text-[11px] leading-relaxed">
                  <p className="text-neutral-200">
                    <strong>Use when:</strong> {item.whenToUse}
                  </p>
                  <p className="text-emerald-300">
                    <strong>Pros:</strong> {item.advantages.join("; ")}
                  </p>
                  <p className="text-rose-300">
                    <strong>Caveats:</strong> {item.limitations.join("; ")}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <LightingAiMentorCard
          topicTitle="Artificial Studio Lighting"
          prompts={[
            "Should a beginner buy continuous LED panels or a speedlight flash first?",
            "Why do studio strobes overpower bright midday sunlight easier than continuous LEDs?",
            "How do honeycomb grids help keep white bedroom walls dark behind a portrait?",
          ]}
        />

        <LightingBottomNav
          prevHref="/learn/lighting/natural-light"
          prevLabel="Natural Lighting Mastery"
          nextHref="/learn/lighting/modifiers"
          nextLabel="Light Modifiers Comparison Lab"
        />
      </div>
    </div>
  );
}
