import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { getAllFocusTechniques } from "@/data/photography/focus";
import { resolvePhotographyAssets } from "@/lib/visual-assets";
import { FocusGuideView } from "@/components/learning/FocusGuideView";

export const metadata: Metadata = {
  title: "Focus & Camera Techniques — ShutterWise AI",
  description:
    "Master Single AF (AF-S), Continuous AF (AF-C), Manual Focus peaking, AF Area selection, Subject Tracking, Depth of Field geometry, and Background Separation.",
};

export default function FocusTechniquesPage() {
  const techniques = getAllFocusTechniques();
  const assets = resolvePhotographyAssets();
  const supportingAssets = [
    assets["aperture-bokeh-subject-isolation"],
    assets["focal-length-perspective-compression"],
  ].filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div className="flex flex-col flex-1">
      <PageHeader
        badge="Phase 5 · Focus & Optics"
        title="Focus Modes, Tracking & Background Separation"
        description="Learn how autofocus area modes, eye tracking, manual focus peaking, and optical distance geometry keep subjects razor sharp while separating messy backgrounds."
      />

      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <FocusGuideView techniques={techniques} supportingAssets={supportingAssets} />
      </div>
    </div>
  );
}
