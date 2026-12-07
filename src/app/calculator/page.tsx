import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { resolvePhotographyAssets } from "@/lib/visual-assets";
import { ExposureCalculatorWorkbench } from "@/components/calculator/ExposureCalculatorWorkbench";

export const metadata: Metadata = {
  title: "Interactive Exposure Calculator & Visual Learning — ShutterWise AI",
  description:
    "Explore how ISO, aperture, and shutter speed affect EV100, ISO-adjusted EV, exposure stop differences, depth of field, and motion blur with deterministic optical formulas.",
};

export default function CalculatorPage() {
  const assets = resolvePhotographyAssets();

  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader
        badge="Phase 4 • Interactive Optical Lab"
        title="Interactive Exposure Calculator"
        description="Experiment with ISO, aperture, and shutter speed in real time using deterministic EV formulas, stop comparisons, and curated photography learning visuals."
      />

      <div className="flex-1 bg-[#121212]">
        <ExposureCalculatorWorkbench assets={assets} />
      </div>
    </div>
  );
}
