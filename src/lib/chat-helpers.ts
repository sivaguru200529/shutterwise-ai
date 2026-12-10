import type { ChatMessage } from "../types/chat";

export interface WelcomePromptCard {
  id: string;
  title: string;
  prompt: string;
  tag: string;
}

export const CHAT_WELCOME_PROMPTS: readonly WelcomePromptCard[] = [
  {
    id: "exposure",
    title: "Understand Exposure",
    prompt: "Explain the exposure triangle with practical examples.",
    tag: "Fundamentals",
  },
  {
    id: "lighting",
    title: "Master Photography Lighting",
    prompt: "How do I create soft lighting for a portrait?",
    tag: "Lighting",
  },
  {
    id: "settings",
    title: "Camera Settings",
    prompt: "What camera settings should I use for street photography?",
    tag: "Presets",
  },
  {
    id: "composition",
    title: "Composition Techniques",
    prompt: "Teach me how to use leading lines in photography.",
    tag: "Framing",
  },
] as const;

export const CHAT_MODEL_DISPLAY_LABEL = "openai/gpt-oss-20b";
export const MAX_CHAT_INPUT_CHARS = 500;
export const MAX_CHAT_API_HISTORY = 6;

/**
 * Produces a concise preview label for the single active browser conversation thread.
 */
export function getActiveSessionTitle(messages: ChatMessage[]): string {
  const firstUser = messages.find((m) => m.role === "user" && m.content.trim().length > 0);
  if (!firstUser) {
    return "New Conversation";
  }
  const normalized = firstUser.content.replace(/\s+/g, " ").trim();
  return normalized.length > 44 ? `${normalized.slice(0, 44)}...` : normalized;
}

/**
 * Prepares conversation history and prompt when regenerating an assistant message.
 * Strips the target assistant reply (and its paired trailing user prompt) so re-sending
 * cleanly replaces that turn without duplicating the user message bubble.
 */
export function prepareRegenerateTurn(
  messages: ChatMessage[],
  assistantMessageId: string
): { promptText: string; baseMessages: ChatMessage[] } | null {
  const targetIdx = messages.findIndex(
    (m) => m.id === assistantMessageId && m.role === "assistant"
  );
  if (targetIdx === -1) {
    return null;
  }

  // Locate the nearest preceding user prompt for that assistant response
  let userIdx = -1;
  for (let i = targetIdx - 1; i >= 0; i--) {
    if (messages[i].role === "user" && messages[i].content.trim().length > 0) {
      userIdx = i;
      break;
    }
  }

  if (userIdx === -1) {
    return null;
  }

  return {
    promptText: messages[userIdx].content.trim(),
    baseMessages: messages.slice(0, userIdx),
  };
}
