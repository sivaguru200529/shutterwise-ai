"use client";

import { useState, useEffect, useRef, useCallback, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  ChatMessage,
  ChatRequestBody,
  ChatResponseBody,
  ChatErrorResponse,
} from "@/types/chat";
import {
  loadStoredChatHistory,
  saveChatHistory,
  clearStoredChatHistory,
} from "@/lib/storage";
import {
  MAX_CHAT_API_HISTORY,
  prepareRegenerateTurn,
} from "@/lib/chat-helpers";
import { ChatSidebar } from "@/components/chat/ChatSidebar";
import { ChatHeader } from "@/components/chat/ChatHeader";
import { ChatMessageList } from "@/components/chat/ChatMessageList";
import { ChatComposer } from "@/components/chat/ChatComposer";

function generateMessageId(prefix: "user" | "assistant"): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function getCurrentTimestamp(): number {
  return Date.now();
}

function ChatContent() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorNotice, setErrorNotice] = useState<string | null>(null);
  const [lastFailedMessage, setLastFailedMessage] = useState<string | null>(null);
  const [isClientLoaded, setIsClientLoaded] = useState(false);
  const [showScrollToBottom, setShowScrollToBottom] = useState(false);
  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState(true);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const searchParams = useSearchParams();
  const messagesContainerRef = useRef<HTMLDivElement | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const isNearBottomRef = useRef(true);
  const isInitialMountRef = useRef(true);
  const previousMessagesCountRef = useRef(0);
  const abortControllerRef = useRef<AbortController | null>(null);
  const activeRequestIdRef = useRef<number>(0);

  // Dedicated container scroll-to-bottom helper (never scrolls the browser window)
  const scrollToBottom = useCallback((smooth = true) => {
    requestAnimationFrame(() => {
      const container = messagesContainerRef.current;
      if (!container) return;
      container.scrollTo({
        top: container.scrollHeight,
        behavior: smooth ? "smooth" : "auto",
      });
      isNearBottomRef.current = true;
      setShowScrollToBottom(false);
    });
  }, []);

  // Dedicated container scroll-to-message-top helper (never scrolls the browser window)
  const scrollToMessageTop = useCallback((messageId: string, smooth = true) => {
    requestAnimationFrame(() => {
      const container = messagesContainerRef.current;
      if (!container) return;
      const element = document.getElementById(`message-${messageId}`);
      if (!element) return;

      const containerRect = container.getBoundingClientRect();
      const elementRect = element.getBoundingClientRect();
      const targetScrollTop =
        container.scrollTop + (elementRect.top - containerRect.top) - 16;

      container.scrollTo({
        top: Math.max(0, targetScrollTop),
        behavior: smooth ? "smooth" : "auto",
      });

      const { scrollHeight, clientHeight } = container;
      isNearBottomRef.current = scrollHeight - (targetScrollTop + clientHeight) < 80;
    });
  }, []);

  // Monitor scroll position inside the conversation container
  const handleScroll = useCallback(() => {
    const container = messagesContainerRef.current;
    if (!container) return;

    const { scrollTop, scrollHeight, clientHeight } = container;
    const distanceFromBottom = scrollHeight - (scrollTop + clientHeight);

    const isAtBottom = distanceFromBottom < 80;
    isNearBottomRef.current = isAtBottom;

    const hasScrollableContent = scrollHeight > clientHeight + 40;
    const shouldShow = !isAtBottom && hasScrollableContent;
    setShowScrollToBottom((prev) => (prev !== shouldShow ? shouldShow : prev));
  }, []);

  // Reset window scroll to top on initial mount when navigating from long pages
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  // Hydrate single active conversation from localStorage on initial client mount
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const stored = loadStoredChatHistory();
      if (stored.length > 0) {
        setMessages(stored);
      }
      setIsClientLoaded(true);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  // Cleanup active AbortController on component unmount
  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  // Handle contextual prompt query params (/chat?prompt=...)
  useEffect(() => {
    const promptParam = searchParams.get("prompt");
    if (promptParam && promptParam.trim()) {
      const frame = requestAnimationFrame(() => {
        setInputText(promptParam.trim());
        setTimeout(() => {
          textareaRef.current?.focus({ preventScroll: true });
        }, 50);
      });
      return () => cancelAnimationFrame(frame);
    }
  }, [searchParams]);

  // Persist active conversation messages to localStorage after client hydration
  useEffect(() => {
    if (isClientLoaded) {
      saveChatHistory(messages);
    }
  }, [messages, isClientLoaded]);

  // Intelligent scrolling on new user or assistant messages without hijacking reading position
  useEffect(() => {
    if (isInitialMountRef.current) {
      isInitialMountRef.current = false;
      previousMessagesCountRef.current = messages.length;
      return;
    }

    if (messages.length > previousMessagesCountRef.current) {
      const lastMessage = messages[messages.length - 1];
      if (lastMessage?.role === "user") {
        scrollToBottom(true);
      } else if (lastMessage?.role === "assistant") {
        if (isNearBottomRef.current) {
          scrollToMessageTop(lastMessage.id, true);
        }
      }
    }

    previousMessagesCountRef.current = messages.length;
  }, [messages, scrollToBottom, scrollToMessageTop]);

  // Reveal loading indicator only when user is already near bottom
  useEffect(() => {
    if (isLoading && isNearBottomRef.current) {
      scrollToBottom(true);
    }
  }, [isLoading, scrollToBottom]);

  const handleStopGenerating = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    setIsLoading(false);
  }, []);

  const handleSendMessage = async (
    textToSend: string,
    options: { isRetry?: boolean; baseMessagesOverride?: ChatMessage[] } = {}
  ) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isLoading) return;

    setErrorNotice(null);
    setLastFailedMessage(null);

    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }

    const requestId = ++activeRequestIdRef.current;
    const controller = new AbortController();
    abortControllerRef.current = controller;

    // Deduplicate trailing failed user message on retry, or use clean override slice on regenerate
    const sourceMessages = options.baseMessagesOverride ?? messages;
    const baseMessages =
      options.isRetry &&
      !options.baseMessagesOverride &&
      sourceMessages.length > 0 &&
      sourceMessages[sourceMessages.length - 1].role === "user" &&
      sourceMessages[sourceMessages.length - 1].content === trimmed
        ? sourceMessages.slice(0, -1)
        : sourceMessages;

    const userMsg: ChatMessage = {
      id: generateMessageId("user"),
      role: "user",
      content: trimmed,
      timestamp: getCurrentTimestamp(),
    };

    const updatedMessages = [...baseMessages, userMsg];
    setMessages(updatedMessages);
    setInputText("");
    setIsLoading(true);

    try {
      const historyPayload = baseMessages.slice(-MAX_CHAT_API_HISTORY).map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const requestBody: ChatRequestBody = {
        message: trimmed,
        history: historyPayload,
      };

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
        signal: controller.signal,
      });

      if (requestId !== activeRequestIdRef.current) {
        return;
      }

      const data: ChatResponseBody | ChatErrorResponse = await res.json();

      if (requestId !== activeRequestIdRef.current) {
        return;
      }

      if (!res.ok) {
        const errorMsg =
          "error" in data
            ? data.error
            : "Failed to receive a response from the AI mentor.";
        setErrorNotice(errorMsg);
        setLastFailedMessage(trimmed);
        return;
      }

      if ("reply" in data && data.reply) {
        const assistantMsg: ChatMessage = {
          id: generateMessageId("assistant"),
          role: "assistant",
          content: data.reply,
          timestamp: getCurrentTimestamp(),
        };
        setMessages((prev) => [...prev, assistantMsg]);
      } else {
        throw new Error("Empty response received from the server.");
      }
    } catch (err: unknown) {
      if (requestId !== activeRequestIdRef.current) {
        return;
      }

      if (
        controller.signal.aborted ||
        (err instanceof Error && err.name === "AbortError")
      ) {
        return;
      }

      const displayErr =
        err instanceof Error
          ? err.message
          : "Network error. Unable to reach the server.";
      setErrorNotice(displayErr);
      setLastFailedMessage(trimmed);
    } finally {
      if (requestId === activeRequestIdRef.current) {
        setIsLoading(false);
        abortControllerRef.current = null;
        setTimeout(() => {
          textareaRef.current?.focus({ preventScroll: true });
        }, 50);
      }
    }
  };

  const handleClearChat = () => {
    if (messages.length === 0) {
      textareaRef.current?.focus({ preventScroll: true });
      return;
    }

    const confirmClear = window.confirm(
      "Start a new chat? Since ShutterWise AI stores only your active browser session locally, starting fresh clears the current thread."
    );
    if (confirmClear) {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
        abortControllerRef.current = null;
      }
      activeRequestIdRef.current += 1;
      setIsLoading(false);
      clearStoredChatHistory();
      setMessages([]);
      setErrorNotice(null);
      setLastFailedMessage(null);
      setShowScrollToBottom(false);
      setTimeout(() => {
        textareaRef.current?.focus({ preventScroll: true });
      }, 50);
    }
  };

  const handleRetryFailed = () => {
    if (lastFailedMessage) {
      handleSendMessage(lastFailedMessage, { isRetry: true });
    }
  };

  const handleRegenerateMessage = (assistantMessageId: string) => {
    if (isLoading) return;
    const prepared = prepareRegenerateTurn(messages, assistantMessageId);
    if (!prepared) return;
    handleSendMessage(prepared.promptText, {
      baseMessagesOverride: prepared.baseMessages,
    });
  };

  return (
    <div className="flex flex-1 min-h-0 w-full bg-[#121212] overflow-hidden">
      {/* Collapsible Left Sidebar & Mobile Drawer */}
      <ChatSidebar
        messages={messages}
        desktopOpen={desktopSidebarOpen}
        mobileOpen={mobileDrawerOpen}
        onToggleDesktop={() => setDesktopSidebarOpen((prev) => !prev)}
        onCloseMobile={() => setMobileDrawerOpen(false)}
        onNewChat={handleClearChat}
      />

      {/* Full-Width Main Chat Area */}
      <div className="flex flex-1 min-w-0 min-h-0 flex-col bg-[#121212]">
        <ChatHeader
          hasMessages={messages.length > 0}
          desktopSidebarOpen={desktopSidebarOpen}
          onToggleDesktopSidebar={() => setDesktopSidebarOpen((prev) => !prev)}
          onOpenMobileDrawer={() => setMobileDrawerOpen(true)}
          onClearChat={handleClearChat}
        />

        <ChatMessageList
          messages={messages}
          isLoading={isLoading}
          errorNotice={errorNotice}
          lastFailedMessage={lastFailedMessage}
          showScrollToBottom={showScrollToBottom}
          containerRef={messagesContainerRef}
          endRef={messagesEndRef}
          onScroll={handleScroll}
          onScrollToBottom={() => scrollToBottom(true)}
          onSelectWelcomePrompt={(prompt) => handleSendMessage(prompt)}
          onRegenerateMessage={handleRegenerateMessage}
          onRetryFailed={handleRetryFailed}
          onDismissError={() => setErrorNotice(null)}
        />

        <ChatComposer
          textareaRef={textareaRef}
          value={inputText}
          isLoading={isLoading}
          onChange={setInputText}
          onSubmit={() => handleSendMessage(inputText)}
          onStopGenerating={handleStopGenerating}
        />
      </div>
    </div>
  );
}

export default function ChatPage() {
  return (
    <Suspense
      fallback={
        <div className="flex flex-1 items-center justify-center text-neutral-400 text-sm font-mono">
          Loading AI Mentor workspace...
        </div>
      }
    >
      <ChatContent />
    </Suspense>
  );
}
