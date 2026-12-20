
"use client";

import { useState } from "react";
import type { SubmitEvent, KeyboardEvent } from "react";
import type { Scenario } from "../../../types/Scenario.type";

type ConversationPanelProps = {
  scenario: Scenario;
  onSendMessage: (content: string) => void;
};

export default function ConversationPanel({
  scenario,
  onSendMessage,
}: ConversationPanelProps) {
  const [draft, setDraft] = useState("");

  const playerName = scenario.playerCharacter || "You";

  function submitMessage(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const content = draft.trim();

    if (!content) return;

    onSendMessage(content);
    setDraft("");
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    }
  }

  return (
    <section className="flex min-h-[600px] flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-[#121019] lg:min-h-[700px]">
      {/* Chat header */}
      <div className="flex items-center justify-between gap-3 border-b border-white/[0.06] px-5 py-4">
        <div>
          <h2 className="font-medium">Conversation</h2>
          <p className="mt-1 text-xs text-zinc-500">
            {scenario.title}
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-white/[0.06] bg-white/[0.03] px-3 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
          <span className="text-[10px] text-zinc-400">
            AI not connected
          </span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex flex-1 flex-col gap-6 overflow-y-auto p-5 md:p-7">
        {scenario.messages.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center py-20 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-400/10 bg-violet-500/10 text-3xl text-violet-300">
              ✧
            </div>

            <h3 className="mt-5 text-lg font-medium">
              Your story begins here
            </h3>

            <p className="mt-2 max-w-sm text-sm leading-6 text-zinc-500">
              Send a message to begin your story. Describe what
              your character says or does, and let the world
              develop through the conversation.
            </p>
          </div>
        ) : (
          scenario.messages.map((message) => {
            const isPlayer = message.senderType === "player";
            const isSystem = message.senderType === "system";

            if (isSystem) {
              return (
                <div
                  key={message.id}
                  className="mx-auto max-w-md rounded-xl border border-white/[0.06] bg-white/[0.03] px-4 py-3 text-center text-xs leading-6 text-zinc-500"
                >
                  {message.content}
                </div>
              );
            }

            return (
              <div
                key={message.id}
                className={`flex gap-3 ${
                  isPlayer ? "flex-row-reverse" : ""
                }`}
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-medium ${
                    isPlayer
                      ? "bg-violet-500/20 text-violet-300"
                      : "bg-[#30223d] text-purple-200"
                  }`}
                >
                  {message.sender.charAt(0).toUpperCase()}
                </div>

                <div
                  className={`flex max-w-[85%] flex-col ${
                    isPlayer ? "items-end" : "items-start"
                  }`}
                >
                  <div className="mb-1.5 flex items-center gap-2">
                    <span className="text-xs font-medium text-zinc-300">
                      {isPlayer
                        ? message.sender === "You"
                          ? playerName
                          : message.sender
                        : message.sender}
                    </span>

                    <span className="text-[10px] text-zinc-600">
                      {message.createdAt}
                    </span>
                  </div>

                  <div
                    className={`rounded-2xl px-4 py-3 text-sm leading-7 ${
                      isPlayer
                        ? "rounded-tr-sm bg-violet-600/20 text-violet-100"
                        : "rounded-tl-sm border border-white/[0.06] bg-[#1b1823] text-zinc-300"
                    }`}
                  >
                    <p className="whitespace-pre-wrap break-words">
                      {message.content}
                    </p>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Message composer */}
      <form
        onSubmit={submitMessage}
        className="border-t border-white/[0.06] p-4 md:p-5"
      >
        <div className="rounded-2xl border border-white/10 bg-[#0d0b13] transition focus-within:border-violet-400/40">
          <textarea
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Write what your character says or does..."
            rows={2}
            className="w-full resize-none bg-transparent px-4 py-4 text-sm leading-6 text-zinc-200 outline-none placeholder:text-zinc-600"
          />

          <div className="flex items-center justify-between px-3 pb-3">
            <span className="text-[10px] text-zinc-600">
              Enter to send · Shift + Enter for a new line
            </span>

            <button
              type="submit"
              disabled={!draft.trim()}
              className="flex items-center gap-2 rounded-xl bg-violet-500 px-4 py-2.5 text-xs font-medium text-white transition hover:bg-violet-400 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Send <span>➤</span>
            </button>
          </div>
        </div>

        <p className="mt-3 text-center text-[10px] text-zinc-600">
          You can also write instructions to guide the story using [brackets].
        </p>
      </form>
    </section>
  );
}
