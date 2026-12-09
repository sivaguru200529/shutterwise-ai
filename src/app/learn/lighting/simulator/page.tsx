import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { InteractiveLightingSimulator } from "@/components/lighting/InteractiveLightingSimulator";
import {
  LightingBottomNav,
  LightingBreadcrumbBar,
} from "@/components/lighting/LightingPageChrome";

export const metadata: Metadata = {
  title: "Interactive 2D Lighting Simulator — ShutterWise AI",
  description:
    "Experiment with studio light direction, inverse-square distance falloff, hard vs soft quality, output intensity, color temperature, and reflector bounce in 2D.",
};

export default function LightingSimulatorPage() {
  return (
    <div className="flex flex-col flex-1">
      <PageHeader
        badge="Phase 6 · Interactive Simulator"
        title="2D Studio Lighting Setup Simulator"
        description="See how changing key light angle, distance, modifier softness, Kelvin warmth, and bounce fill reshape contrast, shadow boundaries, and background falloff."
      />

      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
        <LightingBreadcrumbBar
          currentTitle="Lighting Simulator"
          itemId="lighting:simulator"
          markLabel="Mark Simulator Explored"
        />

        <InteractiveLightingSimulator />

        <LightingBottomNav
          prevHref="/learn/lighting/modifiers"
          prevLabel="Light Modifiers Lab"
          nextHref="/learn/lighting/portrait-setups"
          nextLabel="Portrait Lighting Setups"
        />
      </div>
    </div>
  );
}
