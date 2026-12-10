"use client";

import { useEffect } from "react";
import Link from "next/link";
import type { ChatMessage } from "@/types/chat";
import { getActiveSessionTitle } from "@/lib/chat-helpers";

interface ChatSidebarProps {
  messages: ChatMessage[];
  desktopOpen: boolean;
  mobileOpen: boolean;
  onToggleDesktop: () => void;
  onCloseMobile: () => void;
  onNewChat: () => void;
}

const TOOL_LINKS = [
  { href: "/learn", label: "Learning Hub", hint: "6 modules + genres & lighting" },
  { href: "/calculator", label: "Exposure Calculator", hint: "EV100 & stop delta dials" },
  { href: "/explore", label: "Explore Photograph", hint: "EXIF, histogram & vision" },
  { href: "/recommendations", label: "Camera Settings", hint: "Genre baseline presets" },
] as const;

export function ChatSidebar({
  messages,
  desktopOpen,
  mobileOpen,
  onToggleDesktop,
  onCloseMobile,
  onNewChat,
}: ChatSidebarProps) {
  // Close mobile drawer cleanly on Escape key
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onCloseMobile();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen, onCloseMobile]);

  const sessionTitle = getActiveSessionTitle(messages);
  const messageCount = messages.length;

  const renderSidebarBody = (isCollapsedIconMode: boolean, isMobileDrawer: boolean) => {
    if (isCollapsedIconMode) {
      return (
        <div className="flex h-full flex-col items-center justify-between py-3 px-2 bg-[#141417] border-r border-neutral-800/80">
          <div className="flex flex-col items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleDesktop}
              aria-label="Expand chat sidebar"
              title="Expand sidebar"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-800 bg-neutral-900 text-neutral-300 transition-colors hover:border-neutral-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 cursor-pointer"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12" />
              </svg>
            </button>

            <button
              type="button"
              onClick={onNewChat}
              aria-label="Start new chat"
              title="New Chat"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-500/35 bg-amber-500/15 text-amber-300 transition-colors hover:bg-amber-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 cursor-pointer"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
            </button>
          </div>

          <div className="flex flex-col items-center gap-2">
            <Link
              href="/learn"
              title="Learning Hub"
              aria-label="Learning Hub"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-neutral-400 hover:bg-neutral-800/70 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
              </svg>
            </Link>
            <Link
              href="/explore"
              title="Explore Photograph"
              aria-label="Explore Photograph"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-neutral-400 hover:bg-neutral-800/70 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
              </svg>
            </Link>
          </div>
        </div>
      );
    }

    return (
      <div className="flex h-full w-full flex-col bg-[#141417] border-r border-neutral-800/80">
        {/* Brand & Collapse / Close Control */}
        <div className="flex items-center justify-between border-b border-neutral-800/70 px-4 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-amber-500/35 bg-amber-500/10 text-amber-400">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="12" cy="12" r="9" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </span>
            <div className="leading-tight">
              <p className="text-xs font-bold text-neutral-100">ShutterWise Mentor</p>
              <p className="text-[10px] font-mono text-neutral-500">Photography AI</p>
            </div>
          </div>

          {isMobileDrawer ? (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close navigation drawer"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-neutral-400 hover:bg-neutral-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 cursor-pointer"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          ) : (
            <button
              type="button"
              onClick={onToggleDesktop}
              aria-label="Collapse chat sidebar"
              title="Collapse sidebar"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-neutral-400 hover:bg-neutral-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 cursor-pointer"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
            </button>
          )}
        </div>

        {/* New Chat Button */}
        <div className="p-3">
          <button
            type="button"
            onClick={() => {
              onNewChat();
              if (isMobileDrawer) onCloseMobile();
            }}
            className="flex w-full min-h-[42px] items-center justify-between rounded-xl border border-amber-500/35 bg-amber-500/12 px-3.5 py-2 text-xs font-semibold text-amber-200 transition-colors hover:bg-amber-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <svg className="h-4 w-4 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
              <span>New Chat</span>
            </span>
            <span className="text-[10px] font-mono text-amber-400/80">Fresh thread</span>
          </button>
        </div>

        {/* Scrollable Session & Navigation Body */}
        <div className="flex-1 overflow-y-auto px-3 pb-4 space-y-5">
          {/* Truthful Active Session History */}
          <div className="space-y-2">
            <h3 className="px-2 text-[10px] font-mono font-semibold uppercase tracking-wider text-neutral-500">
              Current Session
            </h3>

            <div className="rounded-xl border border-amber-500/30 bg-[#1a1a1f] px-3 py-2.5 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-[11px] font-semibold text-amber-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Active Thread
                </span>
                <span className="text-[10px] font-mono text-neutral-500">
                  {messageCount} {messageCount === 1 ? "msg" : "msgs"}
                </span>
              </div>
              <p className="truncate text-xs text-neutral-200">{sessionTitle}</p>
            </div>

            <p className="px-2 text-[11px] leading-relaxed text-neutral-500">
              Saves your single active conversation locally in this browser (up to 50 messages). Multi-thread archives and conversation search are not implemented.
            </p>
          </div>

          {/* ShutterWise Tools Navigation */}
          <div className="space-y-1.5">
            <h3 className="px-2 text-[10px] font-mono font-semibold uppercase tracking-wider text-neutral-500">
              Photography Tools
            </h3>
            <nav aria-label="Chat sidebar photography tools" className="space-y-1">
              {TOOL_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    if (isMobileDrawer) onCloseMobile();
                  }}
                  className="block rounded-xl px-2.5 py-2 transition-colors hover:bg-neutral-800/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  <span className="block text-xs font-medium text-neutral-200">
                    {item.label}
                  </span>
                  <span className="block text-[10px] text-neutral-500">
                    {item.hint}
                  </span>
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Desktop / Tablet Collapsible Rail (md+) */}
      <aside
        aria-label="Mentor workspace sidebar"
        className={`hidden md:flex shrink-0 transition-[width] duration-200 ${
          desktopOpen ? "w-64 lg:w-72" : "w-14"
        }`}
      >
        {renderSidebarBody(!desktopOpen, false)}
      </aside>

      {/* Mobile Drawer Overlay (< md) */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Chat sidebar navigation"
        >
          <div
            onClick={onCloseMobile}
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
          />
          <aside className="relative z-10 flex h-full w-72 max-w-[85vw] shadow-2xl">
            {renderSidebarBody(false, true)}
          </aside>
        </div>
      )}
    </>
  );
}
