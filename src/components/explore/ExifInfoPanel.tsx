import type { SanitizedExifMetadata } from "@/types/explore";
import { EXIF_NOT_AVAILABLE } from "@/lib/exif";

export function ExifInfoPanel({ exif }: { exif: SanitizedExifMetadata }) {
  const rows: { label: string; value: string }[] = [
    { label: "Camera Manufacturer", value: exif.make },
    { label: "Camera Model", value: exif.model },
    { label: "Lens Model", value: exif.lensModel },
    { label: "Focal Length", value: exif.focalLength },
    { label: "Aperture", value: exif.aperture },
    { label: "Shutter Speed", value: exif.shutterSpeed },
    { label: "ISO", value: exif.iso },
    { label: "Exposure Comp.", value: exif.exposureCompensation },
    { label: "Capture Date", value: exif.captureDate },
    { label: "EXIF Dimensions", value: exif.exifDimensions },
  ];

  return (
    <section
      aria-labelledby="exif-panel-heading"
      className="rounded-2xl border border-neutral-800 bg-[#161619] p-5 sm:p-6 space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 id="exif-panel-heading" className="text-base font-bold text-white">
          Camera Metadata (EXIF)
        </h3>
        <span
          className={`rounded-full border px-2.5 py-0.5 text-[10px] font-mono ${
            exif.hasAnyExif
              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
              : "border-neutral-700 bg-neutral-900 text-neutral-400"
          }`}
        >
          {exif.hasAnyExif ? "EXIF Recorded" : "No Camera EXIF Found"}
        </span>
      </div>

      {!exif.hasAnyExif && (
        <p className="rounded-xl border border-neutral-800 bg-[#121215] px-3.5 py-2.5 text-xs leading-relaxed text-neutral-300">
          This photograph has no embedded EXIF camera tags (common for PNGs, screenshots, or messaging-app exports). Missing values are shown honestly as &ldquo;Not available&rdquo; and never guessed.
        </p>
      )}

      <dl className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {rows.map((row) => {
          const isMissing = row.value === EXIF_NOT_AVAILABLE;
          return (
            <div
              key={row.label}
              className="rounded-xl border border-neutral-800/80 bg-[#121215] px-3.5 py-2.5"
            >
              <dt className="text-[10px] font-mono uppercase tracking-wider text-neutral-500">
                {row.label}
              </dt>
              <dd
                className={`mt-0.5 text-xs font-semibold ${
                  isMissing ? "text-neutral-500 italic" : "text-neutral-100"
                }`}
              >
                {row.value}
              </dd>
            </div>
          );
        })}
      </dl>

      <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-3.5 py-2.5 text-[11px] leading-relaxed text-emerald-200">
        <strong>Privacy Safeguard:</strong> GPS location coordinates, camera serial numbers, and author/owner tags are excluded locally and never transmitted or logged.
      </div>
    </section>
  );
}
