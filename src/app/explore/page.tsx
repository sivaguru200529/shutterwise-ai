import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { LocalPhotoExplorer } from "@/components/explore/LocalPhotoExplorer";

export const metadata: Metadata = {
  title: "Explore This Photograph — ShutterWise AI",
  description:
    "Inspect any JPEG, PNG, or WebP photograph locally in your browser with sanitized EXIF and pixel histograms, then optionally explore exposure, camera science, composition, lighting, colour, and concepts.",
};

export default function ExplorePhotographPage() {
  return (
    <div className="flex flex-col flex-1">
      <PageHeader
        badge="Local Telemetry · Optional AI Exploration"
        title="Explore This Photograph"
        description="Discover the photography techniques, camera science, lighting, and composition behind your image."
        compact
      />

      <div className="flex-1 bg-[#121212]">
        <LocalPhotoExplorer />
      </div>
    </div>
  );
}
