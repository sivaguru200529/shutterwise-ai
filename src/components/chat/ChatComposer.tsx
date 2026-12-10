"use client";

import { useEffect, type RefObject } from "react";
import { MAX_CHAT_INPUT_CHARS } from "@/lib/chat-helpers";

interface ChatComposerProps {
  textareaRef: RefObject<HTMLTextAreaElement | null>;
  value: string;
  isLoading: boolean;
  onChange: (nextValue: string) => void;
  onSubmit: () => void;
  onStopGenerating: () => void;
}

export function ChatComposer({
  textareaRef,
  value,
  isLoading,
  onChange,
  onSubmit,
  onStopGenerating,
}: ChatComposerProps) {
  // Smoothly auto-resize textarea height between 1 line and 180px ceiling
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    const clampedHeight = Math.min(Math.max(el.scrollHeight, 44), 180);
    el.style.height = `${clampedHeight}px`;
  }, [value, textareaRef]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSubmit();
    }
  };

  const canSend = value.trim().length > 0 && !isLoading;

  return (
    <div className="flex-shrink-0 border-t border-neutral-800/60 bg-[#121212] px-4 pt-3 pb-3 sm:px-6 sm:pb-4">
      <form
        onSubmit={handleFormSubmit}
        className="mx-auto w-full max-w-3xl space-y-2"
      >
        <div className="relative flex items-end gap-2 rounded-2xl border border-neutral-800 bg-[#1a1a1f] px-3.5 py-2.5 shadow-sm transition-colors focus-within:border-amber-500/70 focus-within:ring-1 focus-within:ring-amber-500/40">
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask a photography question (e.g., 'Why is my portrait noisy at ISO 6400?')..."
            rows={1}
            maxLength={MAX_CHAT_INPUT_CHARS}
            aria-label="Message ShutterWise AI Mentor"
            className="max-h-[180px] min-h-[44px] w-full resize-none bg-transparent py-2 text-sm leading-relaxed text-neutral-100 placeholder-neutral-500 focus:outline-none"
          />

          <div className="flex-shrink-0 pb-0.5">
            {isLoading ? (
              <button
                type="button"
                onClick={onStopGenerating}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-rose-500 px-3.5 text-xs font-semibold text-neutral-950 transition-colors hover:bg-rose-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 cursor-pointer"
                aria-label="Stop generating response"
                title="Stop generating"
              >
                <span className="h-2.5 w-2.5 rounded-xs bg-neutral-950" />
                <span>Stop</span>
              </button>
            ) : (
              <button
                type="submit"
                disabled={!canSend}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500 text-neutral-950 transition-colors hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 disabled:cursor-not-allowed disabled:bg-neutral-800 disabled:text-neutral-500 cursor-pointer"
                aria-label="Send message"
                title="Send message"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.3">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                </svg>
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between px-1 text-[11px] font-mono text-neutral-500">
          <span className="hidden sm:inline">
            Press <kbd className="rounded border border-neutral-800 bg-neutral-900 px-1 py-0.5 text-neutral-400">Enter</kbd> to send ·{" "}
            <kbd className="rounded border border-neutral-800 bg-neutral-900 px-1 py-0.5 text-neutral-400">Shift+Enter</kbd> for new line
          </span>
          <span className="sm:hidden">Shift+Enter for new line</span>

          <span className={value.length > 450 ? "font-semibold text-amber-400" : ""}>
            {value.length} / {MAX_CHAT_INPUT_CHARS}
          </span>
        </div>
      </form>
    </div>
  );
}
