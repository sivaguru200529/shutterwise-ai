import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { LIGHT_MODIFIER_COMPARISONS } from "@/data/lighting/natural-artificial";
import { ModifiersExplorer } from "@/components/lighting/ModifiersExplorer";
import {
  LightingAiMentorCard,
  LightingBottomNav,
  LightingBreadcrumbBar,
} from "@/components/lighting/LightingPageChrome";

export const metadata: Metadata = {
  title: "Light Modifiers & Light Control — ShutterWise AI",
  description:
    "Interactive comparison across Softbox, Umbrella, Reflector, Diffuser, Grid, Snoot, and Beauty Dish showing beam spread and distance optics.",
};

export default function LightModifiersPage() {
  return (
    <div className="flex flex-col flex-1">
      <PageHeader
        badge="Phase 6 · Module 4"
        title="Light Modifiers & Spill Control Lab"
        description="Compare how modifiers shape beam spread, softness, and contrast—and understand why physical modifier size and subject distance always dictate real results."
      />

      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
        <LightingBreadcrumbBar
          currentTitle="Light Modifiers"
          itemId="lighting:modifiers"
        />

        <ModifiersExplorer modifiers={LIGHT_MODIFIER_COMPARISONS} />

        <LightingAiMentorCard
          topicTitle="Light Modifiers"
          prompts={[
            "Which modifier should I use for soft lighting?",
            "Compare a shoot-through umbrella versus an octagonal softbox in a tiny living room.",
            "How does moving a beauty dish from 3 feet to 12 feet back change its lighting look?",
          ]}
        />

        <LightingBottomNav
          prevHref="/learn/lighting/artificial-light"
          prevLabel="Artificial Lighting Gear"
          nextHref="/learn/lighting/simulator"
          nextLabel="Interactive 2D Lighting Simulator"
        />
      </div>
    </div>
  );
}
