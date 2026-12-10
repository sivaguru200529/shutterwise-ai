"use client";

import { useState, type RefObject } from "react";
import type { ChatMessage } from "@/types/chat";
import { MarkdownContent } from "@/components/chat/MarkdownContent";
import { ChatWelcomeScreen } from "@/components/chat/ChatWelcomeScreen";

interface ChatMessageListProps {
  messages: ChatMessage[];
  isLoading: boolean;
  errorNotice: string | null;
  lastFailedMessage: string | null;
  showScrollToBottom: boolean;
  containerRef: RefObject<HTMLDivElement | null>;
  endRef: RefObject<HTMLDivElement | null>;
  onScroll: () => void;
  onScrollToBottom: () => void;
  onSelectWelcomePrompt: (prompt: string) => void;
  onRegenerateMessage: (assistantMessageId: string) => void;
  onRetryFailed: () => void;
  onDismissError: () => void;
}

export function ChatMessageList({
  messages,
  isLoading,
  errorNotice,
  lastFailedMessage,
  showScrollToBottom,
  containerRef,
  endRef,
  onScroll,
  onScrollToBottom,
  onSelectWelcomePrompt,
  onRegenerateMessage,
  onRetryFailed,
  onDismissError,
}: ChatMessageListProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (messageId: string, content: string) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedId(messageId);
      setTimeout(() => {
        setCopiedId((prev) => (prev === messageId ? null : prev));
      }, 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts; ignore safely
    }
  };

  let latestAssistantId: string | null = null;
  for (let i = messages.length - 1; i >= 0; i--) {
    if (messages[i].role === "assistant") {
      latestAssistantId = messages[i].id;
      break;
    }
  }

  return (
    <div className="relative flex-1 min-h-0 flex flex-col">
      <div
        ref={containerRef}
        onScroll={onScroll}
        role="log"
        aria-live="polite"
        aria-label="Conversation with ShutterWise Photography Mentor"
        className="flex-1 overflow-y-auto px-4 py-6 sm:px-6"
      >
        {messages.length === 0 ? (
          <div className="flex min-h-full items-center justify-center">
            <ChatWelcomeScreen
              onSelectPrompt={onSelectWelcomePrompt}
              disabled={isLoading}
            />
          </div>
        ) : (
          <div className="mx-auto w-full max-w-3xl space-y-6 pb-4">
            {messages.map((msg) => {
              const timeLabel = new Date(msg.timestamp).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              });

              if (msg.role === "user") {
                return (
                  <div
                    key={msg.id}
                    id={`message-${msg.id}`}
                    className="flex flex-col items-end gap-1"
                  >
                    <div className="max-w-[85%] sm:max-w-[75%] rounded-2xl rounded-br-sm border border-neutral-800 bg-[#222227] px-4 py-2.5 text-sm leading-relaxed text-neutral-100 whitespace-pre-wrap break-words">
                      {msg.content}
                    </div>
                    <span className="px-1 text-[10px] font-mono text-neutral-500">
                      {timeLabel}
                    </span>
                  </div>
                );
              }

              const isCopied = copiedId === msg.id;
              const isLatestAssistant = msg.id === latestAssistantId;

              return (
                <article
                  key={msg.id}
                  id={`message-${msg.id}`}
                  className="group space-y-2.5"
                >
                  {/* Assistant Author Header */}
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-amber-500/35 bg-amber-500/10 text-amber-400">
                      <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="9" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    </span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-xs font-semibold text-neutral-200">
                        ShutterWise Mentor
                      </span>
                      <span className="text-[10px] font-mono text-neutral-500">
                        {timeLabel}
                      </span>
                    </div>
                  </div>

                  {/* Clean Document-Style Assistant Body */}
                  <div className="pl-0 sm:pl-9 min-w-0">
                    <MarkdownContent content={msg.content} />

                    {/* Message Action Bar */}
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopy(msg.id, msg.content)}
                        className="inline-flex min-h-[28px] items-center gap-1.5 rounded-lg border border-neutral-800/90 bg-[#18181c] px-2.5 py-1 text-[11px] font-medium text-neutral-400 transition-colors hover:border-neutral-700 hover:text-neutral-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 cursor-pointer"
                        aria-label={isCopied ? "Response copied" : "Copy response"}
                      >
                        {isCopied ? (
                          <>
                            <svg className="h-3.5 w-3.5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                            </svg>
                            <span className="text-emerald-300">Copied</span>
                          </>
                        ) : (
                          <>
                            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184" />
                            </svg>
                            <span>Copy</span>
                          </>
                        )}
                      </button>

                      {isLatestAssistant && !isLoading && (
                        <button
                          type="button"
                          onClick={() => onRegenerateMessage(msg.id)}
                          className="inline-flex min-h-[28px] items-center gap-1.5 rounded-lg border border-neutral-800/90 bg-[#18181c] px-2.5 py-1 text-[11px] font-medium text-neutral-400 transition-colors hover:border-amber-500/40 hover:text-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 cursor-pointer"
                          aria-label="Regenerate response"
                        >
                          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.9">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182" />
                          </svg>
                          <span>Regenerate</span>
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}

            {/* Loading / Thinking Indicator */}
            {isLoading && (
              <div className="space-y-2" role="status" aria-live="polite">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-amber-500/35 bg-amber-500/10 text-amber-400">
                    <svg className="h-3.5 w-3.5 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <circle cx="12" cy="12" r="9" opacity="0.25" />
                      <path d="M12 3a9 9 0 0 1 9 9" strokeLinecap="round" />
                    </svg>
                  </span>
                  <span className="text-xs font-medium text-neutral-400">
                    Thinking through optics and exposure...
                  </span>
                </div>
              </div>
            )}

            {/* Friendly Error & Manual Retry Banner */}
            {errorNotice && (
              <div
                role="alert"
                className="rounded-xl border border-rose-500/35 bg-rose-500/10 p-4 text-xs text-rose-200 flex items-start gap-3"
              >
                <svg className="h-4 w-4 text-rose-400 flex-shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>

                <div className="flex-1 space-y-2">
                  <p className="leading-relaxed text-rose-100">{errorNotice}</p>
                  {lastFailedMessage && !isLoading && (
                    <button
                      type="button"
                      onClick={onRetryFailed}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/35 bg-rose-500/20 px-3 py-1.5 text-[11px] font-semibold text-rose-100 transition-colors hover:bg-rose-500/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 cursor-pointer"
                    >
                      <span>↻ Try again</span>
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={onDismissError}
                  aria-label="Dismiss error"
                  className="rounded p-1 text-rose-300 hover:bg-rose-500/20 hover:text-white cursor-pointer"
                >
                  ✕
                </button>
              </div>
            )}

            <div ref={endRef} />
          </div>
        )}
      </div>

      {/* Floating Return-to-Bottom Pill */}
      {showScrollToBottom && (
        <button
          type="button"
          onClick={onScrollToBottom}
          aria-label="Scroll to latest messages"
          className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-1.5 rounded-full border border-neutral-700/90 bg-[#1a1a1f]/95 px-3.5 py-1.5 text-xs font-medium text-neutral-200 shadow-lg backdrop-blur-xs transition-colors hover:border-amber-500/50 hover:text-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 cursor-pointer"
        >
          <svg className="h-3.5 w-3.5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.3">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" />
          </svg>
          <span>Scroll to latest</span>
        </button>
      )}
    </div>
  );
}
