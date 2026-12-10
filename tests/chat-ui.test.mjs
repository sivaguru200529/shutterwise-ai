import { describe, it } from "node:test";
import assert from "node:assert/strict";

import {
  CHAT_MODEL_DISPLAY_LABEL,
  CHAT_WELCOME_PROMPTS,
  MAX_CHAT_API_HISTORY,
  MAX_CHAT_INPUT_CHARS,
  getActiveSessionTitle,
  prepareRegenerateTurn,
} from "../src/lib/chat-helpers.ts";

describe("Chat Interface Helpers & Redesign Integrity", () => {
  it("provides the exact 4 photography welcome prompt cards", () => {
    assert.equal(CHAT_WELCOME_PROMPTS.length, 4);
    assert.deepEqual(
      CHAT_WELCOME_PROMPTS.map((p) => [p.title, p.prompt]),
      [
        [
          "Understand Exposure",
          "Explain the exposure triangle with practical examples.",
        ],
        [
          "Master Photography Lighting",
          "How do I create soft lighting for a portrait?",
        ],
        [
          "Camera Settings",
          "What camera settings should I use for street photography?",
        ],
        [
          "Composition Techniques",
          "Teach me how to use leading lines in photography.",
        ],
      ]
    );
    assert.equal(CHAT_MODEL_DISPLAY_LABEL, "openai/gpt-oss-20b");
    assert.equal(MAX_CHAT_INPUT_CHARS, 500);
    assert.equal(MAX_CHAT_API_HISTORY, 6);
  });

  it("formats active single-thread session labels cleanly and handles empty state", () => {
    assert.equal(getActiveSessionTitle([]), "New Conversation");

    assert.equal(
      getActiveSessionTitle([
        {
          id: "u1",
          role: "user",
          content: "  Explain   ISO noise   ",
          timestamp: 1000,
        },
      ]),
      "Explain ISO noise"
    );

    const longTitle = getActiveSessionTitle([
      {
        id: "u2",
        role: "user",
        content:
          "Why does my handheld night portrait show motion blur even when shutter speed is 1/60s on an 85mm prime?",
        timestamp: 1000,
      },
    ]);
    assert.equal(longTitle.endsWith("..."), true);
    assert.equal(longTitle.length, 47);
  });

  it("slices conversation cleanly when regenerating the last assistant response", () => {
    const history = [
      { id: "u1", role: "user", content: "What is aperture?", timestamp: 1 },
      { id: "a1", role: "assistant", content: "Opening inside lens.", timestamp: 2 },
      { id: "u2", role: "user", content: "What is shutter speed?", timestamp: 3 },
      { id: "a2", role: "assistant", content: "Exposure duration.", timestamp: 4 },
    ];

    const regen = prepareRegenerateTurn(history, "a2");
    assert.ok(regen);
    assert.equal(regen.promptText, "What is shutter speed?");
    assert.deepEqual(
      regen.baseMessages.map((m) => m.id),
      ["u1", "a1"]
    );

    assert.equal(prepareRegenerateTurn(history, "missing-id"), null);
    assert.equal(
      prepareRegenerateTurn([{ id: "a1", role: "assistant", content: "Hi", timestamp: 1 }], "a1"),
      null
    );
  });
});
