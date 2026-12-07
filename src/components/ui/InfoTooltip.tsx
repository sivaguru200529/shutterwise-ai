"use client";

import { useState, useId } from "react";

interface InfoTooltipProps {
  label: string;
  content: string;
}

/**
 * Accessible tooltip toggle supporting keyboard focus, hover, and click/tap on touch devices.
 */
export function InfoTooltip({ label, content }: InfoTooltipProps) {
  const [open, setOpen] = useState(false);
  const tooltipId = useId();

  return (
    <span
      className="relative inline-flex items-center align-middle"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        aria-label={label}
        aria-expanded={open}
        aria-describedby={open ? tooltipId : undefined}
        className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-neutral-700 bg-neutral-900 text-[10px] font-mono font-bold text-neutral-400 hover:border-amber-500/50 hover:text-amber-400 focus:border-amber-500 focus:text-amber-400 focus:outline-none transition-colors"
      >
        ?
      </button>

      {open && (
        <span
          id={tooltipId}
          role="tooltip"
          className="absolute bottom-full left-1/2 z-30 mb-2 w-64 -translate-x-1/2 rounded-xl border border-neutral-700 bg-[#101013] p-3 text-left text-[11px] font-normal leading-relaxed text-neutral-200 shadow-2xl pointer-events-none"
        >
          {content}
        </span>
      )}
    </span>
  );
}
