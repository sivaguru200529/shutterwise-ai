"use client";

import { CHAT_WELCOME_PROMPTS } from "@/lib/chat-helpers";

interface ChatWelcomeScreenProps {
  onSelectPrompt: (prompt: string) => void;
  disabled: boolean;
}

export function ChatWelcomeScreen({
  onSelectPrompt,
  disabled,
}: ChatWelcomeScreenProps) {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col items-center justify-center py-8 sm:py-14 px-2 text-center">
      {/* Compact Brand Aperture Emblem */}
      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-500/35 bg-amber-500/10 text-amber-400">
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="3" />
          <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
        </svg>
      </div>

      <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-amber-400/90">
        ShutterWise AI · Explain the Why
      </span>

      <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-neutral-100 sm:text-3xl">
        What are we shooting today?
      </h2>

      <p className="mt-3 max-w-lg text-sm leading-relaxed text-neutral-400">
        Ask about camera exposure dials, studio or natural lighting, focus techniques, or troubleshooting blurry and noisy photographs—explained with clear optical reasoning.
      </p>

      {/* Four Starter Prompt Cards */}
      <div className="mt-8 grid w-full grid-cols-1 gap-3 sm:grid-cols-2 text-left">
        {CHAT_WELCOME_PROMPTS.map((item) => (
          <button
            key={item.id}
            type="button"
            disabled={disabled}
            onClick={() => onSelectPrompt(item.prompt)}
            className="group flex flex-col justify-between rounded-2xl border border-neutral-800/90 bg-[#18181c] p-4 transition-colors hover:border-amber-500/45 hover:bg-[#1e1e24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400/90">
                  {item.tag}
                </span>
                <svg
                  className="h-3.5 w-3.5 text-neutral-500 transition-transform group-hover:translate-x-0.5 group-hover:text-amber-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </div>
              <h3 className="mt-1 text-sm font-semibold text-neutral-100">
                {item.title}
              </h3>
            </div>

            <p className="mt-2 text-xs leading-relaxed text-neutral-400">
              {item.prompt}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
