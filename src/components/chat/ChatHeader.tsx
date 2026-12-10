"use client";

import Link from "next/link";
import { CHAT_MODEL_DISPLAY_LABEL } from "@/lib/chat-helpers";

interface ChatHeaderProps {
  hasMessages: boolean;
  desktopSidebarOpen: boolean;
  onToggleDesktopSidebar: () => void;
  onOpenMobileDrawer: () => void;
  onClearChat: () => void;
}

export function ChatHeader({
  hasMessages,
  desktopSidebarOpen,
  onToggleDesktopSidebar,
  onOpenMobileDrawer,
  onClearChat,
}: ChatHeaderProps) {
  return (
    <header className="flex-shrink-0 flex items-center justify-between gap-3 border-b border-neutral-800/80 bg-[#121212] px-4 py-2.5 sm:px-6">
      <div className="flex items-center gap-2.5 min-w-0">
        {/* Mobile drawer toggle */}
        <button
          type="button"
          onClick={onOpenMobileDrawer}
          aria-label="Open chat sidebar"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-800 bg-[#18181b] text-neutral-300 hover:border-neutral-700 hover:text-white md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 cursor-pointer"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12" />
          </svg>
        </button>

        {/* Desktop sidebar toggle inside header */}
        <button
          type="button"
          onClick={onToggleDesktopSidebar}
          aria-label={desktopSidebarOpen ? "Hide sidebar" : "Show sidebar"}
          className="hidden md:inline-flex h-8 w-8 items-center justify-center rounded-lg text-neutral-400 hover:bg-neutral-800/70 hover:text-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 cursor-pointer"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.9">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 5.25h16.5m-16.5 4.5h16.5m-16.5 4.5h16.5m-16.5 4.5h16.5" />
          </svg>
        </button>

        <div className="flex items-center gap-2 min-w-0">
          <h1 className="truncate text-sm font-semibold text-neutral-100 sm:text-base">
            AI Photography Mentor
          </h1>
          <span className="hidden sm:inline-flex rounded-full border border-neutral-800 bg-[#18181c] px-2.5 py-0.5 text-[11px] font-mono text-neutral-400">
            {CHAT_MODEL_DISPLAY_LABEL}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <Link
          href="/learn"
          className="hidden sm:inline-flex min-h-[34px] items-center rounded-lg border border-neutral-800 bg-[#18181c] px-3 py-1 text-xs font-medium text-neutral-300 transition-colors hover:border-neutral-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        >
          Curriculum
        </Link>

        {hasMessages && (
          <button
            type="button"
            onClick={onClearChat}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-neutral-800 bg-[#18181c] px-3 py-1 text-xs font-medium text-neutral-300 transition-colors hover:border-rose-500/40 hover:text-rose-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 cursor-pointer"
            title="Clear current browser conversation"
            aria-label="Clear chat history"
          >
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            <span>New Chat</span>
          </button>
        )}
      </div>
    </header>
  );
}
