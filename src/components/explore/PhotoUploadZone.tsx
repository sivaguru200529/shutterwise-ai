"use client";

import { useRef, useState } from "react";

interface PhotoUploadZoneProps {
  onFileSelected: (file: File) => void;
  isProcessing: boolean;
  errorMessage: string | null;
}

export function PhotoUploadZone({
  onFileSelected,
  isProcessing,
  errorMessage,
}: PhotoUploadZoneProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0 || isProcessing) return;
    onFileSelected(files[0]);
  };

  return (
    <div className="space-y-4">
      <div
        role="button"
        tabIndex={0}
        aria-label="Upload a photograph for local pixel and EXIF inspection"
        aria-disabled={isProcessing}
        onClick={() => !isProcessing && inputRef.current?.click()}
        onKeyDown={(e) => {
          if (!isProcessing && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          if (!isProcessing) setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
        className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-14 text-center transition-all cursor-pointer ${
          isProcessing
            ? "border-neutral-700 bg-[#141417]/70 cursor-wait opacity-75"
            : isDragging
              ? "border-amber-400 bg-amber-500/10 scale-[1.01]"
              : "border-neutral-700 bg-[#161619] hover:border-amber-500/50 hover:bg-[#1a1a1f]"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
          onChange={(e) => {
            handleFiles(e.target.files);
            e.target.value = "";
          }}
          className="sr-only"
          aria-hidden="true"
          tabIndex={-1}
        />

        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-500/30 bg-amber-500/10 text-amber-400">
          {isProcessing ? (
            <svg className="h-7 w-7 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="3"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
              />
            </svg>
          ) : (
            <svg
              className="h-7 w-7"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.75"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
              />
            </svg>
          )}
        </div>

        <h2 className="text-lg font-bold text-white sm:text-xl">
          {isProcessing ? "Processing Photograph Locally..." : "Select or Drop a Photograph"}
        </h2>
        <p className="mt-2 max-w-md text-xs leading-relaxed text-neutral-400 sm:text-sm">
          Inspect real camera EXIF tags, RGB &amp; luminance histograms, shadow/highlight balance, and tonal distribution cleanly in your browser.
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-[11px] font-mono text-neutral-400">
          <span className="rounded-lg border border-neutral-800 bg-neutral-900 px-2.5 py-1">
            JPEG / JPG / PNG / WebP
          </span>
          <span className="rounded-lg border border-neutral-800 bg-neutral-900 px-2.5 py-1">
            Max 20 MB
          </span>
          <span className="rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-emerald-300">
            Processed Locally First
          </span>
        </div>

        {!isProcessing && (
          <span className="mt-6 inline-flex items-center rounded-xl bg-amber-500 px-5 py-2.5 text-xs font-bold text-neutral-950 transition-colors hover:bg-amber-400">
            Choose Image File
          </span>
        )}
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-3 text-xs leading-relaxed text-rose-200 sm:text-sm"
        >
          <strong className="font-semibold text-rose-300">Upload rejected: </strong>
          {errorMessage}
        </div>
      )}
    </div>
  );
}
