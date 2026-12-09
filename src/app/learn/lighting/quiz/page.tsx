import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { InteractiveLightingQuiz } from "@/components/lighting/InteractiveLightingQuiz";

export const metadata: Metadata = {
  title: "Interactive Lighting Mastery Quiz — ShutterWise AI",
  description:
    "18-question assessment spanning lighting fundamentals, light quality, direction, natural & artificial setups, modifiers, portraits, Kelvin WB, and flash.",
};

export default function LightingQuizPage() {
  return (
    <div className="flex flex-col flex-1">
      <PageHeader
        badge="Phase 6 · Lighting Quiz"
        title="Lighting Mastery Quiz & Review"
        description="Challenge your command of shadow quality, directional portrait patterns, modifier spill control, color temperature compensation, and ambient-vs-flash exposure."
      />

      <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <InteractiveLightingQuiz />
      </div>
    </div>
  );
}
