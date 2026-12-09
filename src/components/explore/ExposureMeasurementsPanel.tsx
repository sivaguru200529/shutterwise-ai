import type {
  DeterministicImageMetrics,
  PreprocessedAiImage,
} from "@/types/explore";
import { InfoTooltip } from "@/components/ui/InfoTooltip";

interface ExposureMeasurementsPanelProps {
  metrics: DeterministicImageMetrics;
  optimizedAiImage: PreprocessedAiImage;
  hasAiAnalysis?: boolean;
}

export function ExposureMeasurementsPanel({
  metrics,
  optimizedAiImage,
  hasAiAnalysis = false,
}: ExposureMeasurementsPanelProps) {
  const aiCopyKb = Math.max(1, Math.round(optimizedAiImage.byteSize / 1024));

  return (
    <section
      aria-labelledby="measurements-heading"
      className="rounded-2xl border border-neutral-800 bg-[#161619] p-5 sm:p-6 space-y-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 id="measurements-heading" className="text-base font-bold text-white">
          Decoded Pixel Exposure Measurements
        </h3>
        <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-2.5 py-0.5 text-[10px] font-mono text-sky-300">
          Deterministic Analysis
        </span>
      </div>

      {/* Dimensions & Luminance Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-neutral-800 bg-[#121215] p-3">
          <span className="block text-[10px] font-mono uppercase text-neutral-500">
            Pixel Dimensions
          </span>
          <span className="mt-0.5 block text-xs font-bold text-white">
            {metrics.originalWidth} × {metrics.originalHeight} px
          </span>
        </div>

        <div className="rounded-xl border border-neutral-800 bg-[#121215] p-3">
          <span className="block text-[10px] font-mono uppercase text-neutral-500">
            Aspect Ratio
          </span>
          <span className="mt-0.5 block text-xs font-bold text-amber-300">
            {metrics.aspectRatioLabel}
          </span>
        </div>

        <div className="col-span-2 sm:col-span-1 rounded-xl border border-neutral-800 bg-[#121215] p-3">
          <span className="block text-[10px] font-mono uppercase text-neutral-500">
            Mean Luminance
          </span>
          <span className="mt-0.5 block text-xs font-bold text-white">
            {metrics.meanLuminance} / 255
          </span>
        </div>
      </div>

      {/* Shadow / Midtone / Highlight Stacked Distribution Bar */}
      <div className="rounded-xl border border-neutral-800 bg-[#121215] p-4 space-y-3">
        <div className="flex items-center justify-between text-xs font-semibold text-neutral-200">
          <span>Tonal Zone Distribution</span>
          <span className="text-[11px] font-mono text-neutral-400">Rec.709 Luma</span>
        </div>

        <div className="flex h-3.5 w-full overflow-hidden rounded-full border border-neutral-700 bg-neutral-900">
          <div
            style={{ width: `${metrics.shadowDistributionPct}%` }}
            className="bg-sky-700 transition-all"
            title={`Shadows: ${metrics.shadowDistributionPct}%`}
          />
          <div
            style={{ width: `${metrics.midtoneDistributionPct}%` }}
            className="bg-amber-500 transition-all"
            title={`Midtones: ${metrics.midtoneDistributionPct}%`}
          />
          <div
            style={{ width: `${metrics.highlightDistributionPct}%` }}
            className="bg-neutral-100 transition-all"
            title={`Highlights: ${metrics.highlightDistributionPct}%`}
          />
        </div>

        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          <div>
            <span className="block text-[10px] font-mono text-sky-400">Shadows (0–63)</span>
            <span className="font-bold text-white">{metrics.shadowDistributionPct}%</span>
          </div>
          <div>
            <span className="block text-[10px] font-mono text-amber-400">Midtones (64–191)</span>
            <span className="font-bold text-white">{metrics.midtoneDistributionPct}%</span>
          </div>
          <div>
            <span className="block text-[10px] font-mono text-neutral-300">Highlights (192–255)</span>
            <span className="font-bold text-white">{metrics.highlightDistributionPct}%</span>
          </div>
        </div>
      </div>

      {/* Clipping Extremes & Edge-Contrast Heuristic */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-neutral-800 bg-[#121215] p-3.5">
          <div className="flex items-center justify-between gap-1">
            <span className="text-[10px] font-mono uppercase text-neutral-400">
              Near-Black (L ≤ 8)
            </span>
            <InfoTooltip
              label="Near-black threshold note"
              content="Share of decoded opaque pixels with luminance <= 8. Elevated values suggest deep shadows or intentional low-key backgrounds."
            />
          </div>
          <span className="mt-1 block text-base font-black font-mono text-sky-300">
            {metrics.nearBlackPixelPct}%
          </span>
        </div>

        <div className="rounded-xl border border-neutral-800 bg-[#121215] p-3.5">
          <div className="flex items-center justify-between gap-1">
            <span className="text-[10px] font-mono uppercase text-neutral-400">
              Near-White (L ≥ 247)
            </span>
            <InfoTooltip
              label="Near-white threshold note"
              content="Share of decoded opaque pixels with luminance >= 247. High counts may indicate specular glare or highlight clipping."
            />
          </div>
          <span className="mt-1 block text-base font-black font-mono text-amber-300">
            {metrics.nearWhitePixelPct}%
          </span>
        </div>

        <div className="rounded-xl border border-neutral-800 bg-[#121215] p-3.5">
          <div className="flex items-center justify-between gap-1">
            <span className="text-[10px] font-mono uppercase text-neutral-400">
              Edge Contrast
            </span>
            <InfoTooltip
              label="Edge contrast disclaimer"
              content={metrics.edgeContrastHeuristic.disclaimer}
            />
          </div>
          <span className="mt-1 block text-xs font-bold text-emerald-300">
            {metrics.edgeContrastHeuristic.label} ({metrics.edgeContrastHeuristic.score}/100)
          </span>
        </div>
      </div>

      {metrics.transparentPixelCount > 0 && (
        <p className="rounded-xl border border-neutral-800 bg-[#121215] px-3.5 py-2 text-xs text-neutral-300">
          Transparent background detected ({metrics.transparentPixelPct}% alpha-masked pixels excluded from luminance statistics).
        </p>
      )}

      {/* Beginner Plain-Language Context + Decoded pixel honesty note */}
      <div className="space-y-2 border-t border-neutral-800 pt-3.5 text-[11px] leading-relaxed text-neutral-400">
        <p>
          <strong className="text-neutral-200">How to read these measurements:</strong> Mean luminance (0–255) summarizes overall preview brightness, tonal zones show how pixels balance across shadows, midtones, and highlights, and edge contrast reflects local transition sharpness rather than camera focus accuracy.
        </p>
        <p>{metrics.pixelMeasurementNote}</p>
        <p className="font-mono text-neutral-500">
          {hasAiAnalysis
            ? `Optimized EXIF-stripped JPEG copy (${optimizedAiImage.width} × ${optimizedAiImage.height} · ${aiCopyKb} KB) was transmitted once for your active six-category exploration.`
            : `Local AI-ready copy staged in browser RAM (${optimizedAiImage.width} × ${optimizedAiImage.height} JPEG · ${aiCopyKb} KB · EXIF stripped) — transmitted to Groq only if you click Analyse Photograph.`}
        </p>
      </div>
    </section>
  );
}
