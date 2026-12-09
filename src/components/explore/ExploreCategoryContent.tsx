import type {
  ExploreCategoryAnalysis,
  ExploreCategoryKey,
  SanitizedExifMetadata,
} from "@/types/explore";
import { EXPLORE_CATEGORY_LIST } from "@/lib/explore-state";
import { ExploreObservationCard } from "@/components/explore/ExploreObservationCard";
import { ExploreConceptCard } from "@/components/explore/ExploreConceptCard";
import { ExploreLearningTakeaway } from "@/components/explore/ExploreLearningTakeaway";

interface ExploreCategoryContentProps {
  categoryKey: ExploreCategoryKey;
  analysis: ExploreCategoryAnalysis;
  exif: SanitizedExifMetadata;
  modelName: string;
  privacyDisclosure: string;
}

export function ExploreCategoryContent({
  categoryKey,
  analysis,
  exif,
  modelName,
  privacyDisclosure,
}: ExploreCategoryContentProps) {
  const categoryMeta =
    EXPLORE_CATEGORY_LIST.find((cat) => cat.key === categoryKey) ??
    EXPLORE_CATEGORY_LIST[0];

  const observations = Array.isArray(analysis.observations)
    ? analysis.observations
    : [];
  const concepts = Array.isArray(analysis.concepts) ? analysis.concepts : [];
  const uncertainties = Array.isArray(analysis.uncertainties)
    ? analysis.uncertainties
    : [];

  return (
    <section
      id={`explore-panel-${categoryKey}`}
      role="tabpanel"
      aria-labelledby={`explore-tab-${categoryKey}`}
      className="rounded-2xl border border-neutral-800 bg-[#161619] p-5 sm:p-7 space-y-6"
    >
      {/* Category Header + Neutral Summary */}
      <header className="space-y-2.5 border-b border-neutral-800 pb-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="rounded-lg border border-amber-500/35 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-mono font-bold text-amber-300">
              Category 0{categoryMeta.number}
            </span>
            <span className="rounded-full border border-neutral-800 bg-neutral-900 px-2.5 py-0.5 text-[10px] font-mono text-neutral-400">
              Educational Guide · No Scores or Grades
            </span>
          </div>

          <span className="text-[11px] font-mono text-neutral-500">
            Cached locally in RAM · 0 calls on tab switch
          </span>
        </div>

        <h3 className="text-xl font-black tracking-tight text-white sm:text-2xl">
          {analysis.title || categoryMeta.label}
        </h3>

        <p className="text-sm leading-relaxed text-neutral-200">
          {analysis.summary || "Summary not returned for this category."}
        </p>
      </header>

      {/* Contextual Transparency Callouts for Camera Science & Colour Tone */}
      {categoryKey === "cameraScience" && !exif.hasAnyExif && (
        <div className="rounded-xl border border-neutral-800 bg-[#121215] px-4 py-3 text-xs leading-relaxed text-neutral-300">
          <strong className="text-neutral-100">EXIF telemetry note:</strong> Camera EXIF tags were <span className="font-mono text-amber-300">Not available</span> in this image, so aperture, shutter speed, ISO, and focal length are treated as unconfirmed rather than guessed.
        </div>
      )}

      {categoryKey === "colourTone" && (
        <div className="rounded-xl border border-neutral-800 bg-[#121215] px-4 py-3 text-xs leading-relaxed text-neutral-300">
          <strong className="text-neutral-100">White balance nuance:</strong> Visual notes describe how warm and cool hues appear in decoded sRGB pixels—exact camera Kelvin presets cannot be verified without recorded RAW/EXIF metadata.
        </div>
      )}

      {/* Observations vs Interpretations */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h4 className="text-sm font-bold text-white sm:text-base">
            Observations &amp; Visual Cues
          </h4>
          <span className="text-[11px] font-mono text-neutral-500">
            {observations.length} {observations.length === 1 ? "item" : "items"}
          </span>
        </div>

        {observations.length > 0 ? (
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
            {observations.map((obs, idx) => (
              <ExploreObservationCard key={idx} observation={obs} />
            ))}
          </div>
        ) : (
          <p className="rounded-xl border border-neutral-800 bg-[#121215] px-4 py-3 text-xs text-neutral-400">
            No individual visual cues were populated for this category.
          </p>
        )}
      </div>

      {/* Technical Explanation */}
      <div className="rounded-xl border border-neutral-800 bg-[#121215] p-4 sm:p-5 space-y-2">
        <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400">
          Why it matters · Technical Explanation
        </h4>
        <p className="text-xs leading-relaxed text-neutral-200 sm:text-sm">
          {analysis.technicalExplanation ||
            "Detailed technical notes were unavailable in this response."}
        </p>
      </div>

      {/* Concepts */}
      <div className="space-y-3">
        <h4 className="text-sm font-bold text-white sm:text-base">
          Photography Concepts in Practice
        </h4>

        {concepts.length > 0 ? (
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
            {concepts.map((concept, idx) => (
              <ExploreConceptCard key={idx} concept={concept} />
            ))}
          </div>
        ) : (
          <p className="rounded-xl border border-neutral-800 bg-[#121215] px-4 py-3 text-xs text-neutral-400">
            No additional terminology cards were included for this section.
          </p>
        )}
      </div>

      {/* Learning Takeaway + Uncertainties */}
      <ExploreLearningTakeaway
        learningTakeaway={analysis.learningTakeaway}
        uncertainties={uncertainties}
      />

      {/* Footer Attribution & Privacy Echo */}
      <footer className="border-t border-neutral-800 pt-4 text-[11px] leading-relaxed text-neutral-500 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <span>{privacyDisclosure}</span>
        <span className="font-mono text-neutral-600 shrink-0">Model: {modelName}</span>
      </footer>
    </section>
  );
}
