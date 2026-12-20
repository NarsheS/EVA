
"use client";

import { useState } from "react";
import type { CharacterProfile } from "../../types/CharacterProfile.type";


function CharacterCard({
  character,
  onEdit,
  onRemove,
}: {
  character: CharacterProfile;
  onEdit: () => void;
  onRemove: () => void;
}) {
  const [expanded, setExpanded] = useState(false);

  function renderList(items: string[]) {
    return items.length > 0 ? items.join(", ") : "Not specified";
  }

  function renderDetail(label: string, value: string) {
    if (!value.trim()) return null;

    return (
      <div>
        <p className="mb-1 text-[10px] font-medium uppercase tracking-wider text-zinc-500">
          {label}
        </p>
        <p className="whitespace-pre-wrap text-xs leading-relaxed text-zinc-300">
          {value}
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-white/[0.06] bg-[#0d0b13] p-3">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-lg text-violet-300">
          {character.role === "player" ? "♙" : "✧"}
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">
            {character.name}
          </p>
          <p className="mt-1 text-[10px] uppercase tracking-wider text-zinc-500">
            {character.role === "player"
              ? "Your character"
              : "AI controlled"}
            {character.age && ` · ${character.age}`}
          </p>
        </div>

        <button
          type="button"
          onClick={onEdit}
          title="Edit character"
          className="rounded-lg px-2 py-2 text-xs text-zinc-500 transition hover:bg-white/5 hover:text-violet-300"
        >
          ✎
        </button>

        <button
          type="button"
          onClick={onRemove}
          title="Remove character"
          className="rounded-lg px-2 py-2 text-xs text-zinc-500 transition hover:bg-red-400/10 hover:text-red-400"
        >
          ×
        </button>
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-white/[0.06] pt-3">
        <button
          type="button"
          onClick={() => setExpanded((current) => !current)}
          className="flex items-center gap-2 text-xs text-zinc-400 transition hover:text-violet-300"
        >
          {expanded ? "Hide details" : "View details"}
          <span>{expanded ? "⌃" : "⌄"}</span>
        </button>
      </div>

      {expanded && (
        <div className="mt-4 space-y-4 border-t border-white/[0.06] pt-4">
          {renderDetail("Appearance", character.appearance)}
          {renderDetail("Personality", character.personality)}
          {renderDetail("Background", character.background)}
          {renderDetail("Speech Style", character.speechStyle)}

          {renderDetail("Goals", renderList(character.goals))}
          {renderDetail("Personality Traits", renderList(character.traits))}
          {renderDetail("Knowledge", renderList(character.knowledge))}
          {renderDetail("Secrets", renderList(character.secrets))}
        </div>
      )}
    </div>
  );
}

export default CharacterCard;
