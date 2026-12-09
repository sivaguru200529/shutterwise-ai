"use client";

import { useEffect } from "react";

interface ExplorePrivacyDisclosureProps {
  optimizedWidth: number;
  optimizedHeight: number;
  optimizedByteSize: number;
  onDisclosureVisible: () => void;
}

export function ExplorePrivacyDisclosure({
  optimizedWidth,
  optimizedHeight,
  optimizedByteSize,
  onDisclosureVisible,
}: ExplorePrivacyDisclosureProps) {
  useEffect(() => {
    onDisclosureVisible();
  }, [onDisclosureVisible]);

  const optimizedKb = Math.max(1, Math.round(optimizedByteSize / 1024));

  return (
    <section
      aria-labelledby="explore-privacy-heading"
      className="rounded-2xl border border-amber-500/30 bg-[#171614] p-5 sm:p-6 space-y-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-amber-500/35 bg-amber-500/15 text-amber-400"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
              />
            </svg>
          </span>
          <h3
            id="explore-privacy-heading"
            className="text-sm font-bold text-white sm:text-base"
          >
            Your photograph and privacy
          </h3>
        </div>

        <span className="rounded-full border border-neutral-700 bg-neutral-900 px-2.5 py-0.5 text-[10px] font-mono text-neutral-300">
          {optimizedWidth} × {optimizedHeight} JPEG · {optimizedKb} KB · EXIF stripped
        </span>
      </div>

      <div className="space-y-2 text-xs leading-relaxed text-neutral-300 sm:text-[13px]">
        <p>
          Your photograph is initially processed in your browser. When you choose to analyse it, an optimized JPEG copy with sensitive metadata removed is sent to Groq for AI-powered analysis.
        </p>
        <p className="text-neutral-400">
          ShutterWise AI does not permanently store your uploaded photograph on its servers. Groq processes the submitted image under its own applicable data and privacy policies.
        </p>
      </div>

      <ul className="grid grid-cols-1 gap-2 pt-1 text-[11px] text-neutral-400 sm:grid-cols-3">
        <li className="rounded-xl border border-neutral-800/80 bg-[#121215] px-3 py-2">
          <span className="font-semibold text-neutral-200">Original stays local:</span> Your original file remains strictly in browser memory.
        </li>
        <li className="rounded-xl border border-neutral-800/80 bg-[#121215] px-3 py-2">
          <span className="font-semibold text-neutral-200">Metadata scrubbed:</span> GPS locations, serial numbers, and owner tags are never included.
        </li>
        <li className="rounded-xl border border-neutral-800/80 bg-[#121215] px-3 py-2">
          <span className="font-semibold text-neutral-200">Single request:</span> Only one Groq vision request runs across all six learning tabs.
        </li>
      </ul>
    </section>
  );
}
