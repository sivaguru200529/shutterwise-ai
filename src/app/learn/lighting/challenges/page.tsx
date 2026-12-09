import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { LIGHTING_CHALLENGES } from "@/data/lighting/challenges";
import { LightingChallengesBoard } from "@/components/lighting/LightingChallengesBoard";
import {
  LightingBottomNav,
  LightingBreadcrumbBar,
} from "@/components/lighting/LightingPageChrome";

export const metadata: Metadata = {
  title: "Practical Lighting Challenges — ShutterWise AI",
  description:
    "Eight hands-on photography lighting challenges with required equipment, field steps, expected outcomes, persistent checklists, and completion tracking.",
};

export default function LightingChallengesPage() {
  return (
    <div className="flex flex-col flex-1">
      <PageHeader
        badge="Phase 6 · Field Practice"
        title="Practical Lighting Challenges"
        description="Apply lighting physics directly with your camera—track each self-assessment milestone and persist completed field exercises cleanly across visits."
      />

      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
        <LightingBreadcrumbBar currentTitle="Lighting Challenges" />

        <LightingChallengesBoard challenges={LIGHTING_CHALLENGES} />

        <LightingBottomNav
          prevHref="/learn/lighting/flash"
          prevLabel="Flash Photography Fundamentals"
          nextHref="/learn/lighting/quiz"
          nextLabel="Lighting Mastery Quiz"
        />
      </div>
    </div>
  );
}
