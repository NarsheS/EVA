
"use client";

import { useState } from "react";
import type { Scenario } from "../../../types/Scenario.type";
import type { CharacterRelationship } from "../../../types/CharacterRelationship.type";

function RelationshipManager({
  scenario,
  onUpdate,
}: {
  scenario: Scenario;
  onUpdate: (relationships: CharacterRelationship[]) => void;
}) {
  const [characterAId, setCharacterAId] = useState("");
  const [characterBId, setCharacterBId] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-[#121019] px-4 py-3 text-sm text-white outline-none focus:border-purple-500";

  const buttonClass =
    "rounded-xl bg-purple-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-purple-500 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40";

  function resetForm() {
    setCharacterAId("");
    setCharacterBId("");
    setDescription("");
    setEditingId(null);
  }

  function addRelationship() {
    if (
      !characterAId ||
      !characterBId ||
      characterAId === characterBId ||
      !description.trim()
    ) {
      return;
    }

    const alreadyExists = scenario.relationships.some(
      (relationship) =>
        relationship.id !== editingId &&
        (
          (relationship.characterAId === characterAId &&
            relationship.characterBId === characterBId) ||
          (relationship.characterAId === characterBId &&
            relationship.characterBId === characterAId)
        )
    );

    if (alreadyExists) return;

    if (editingId) {
      onUpdate(
        scenario.relationships.map((relationship) =>
          relationship.id === editingId
            ? {
                ...relationship,
                characterAId,
                characterBId,
                description: description.trim(),
              }
            : relationship
        )
      );
    } else {
      onUpdate([
        ...scenario.relationships,
        {
          id: crypto.randomUUID(),
          characterAId,
          characterBId,
          description: description.trim(),
        },
      ]);
    }

    resetForm();
  }

  function startEditing(relationship: CharacterRelationship) {
    setEditingId(relationship.id);
    setCharacterAId(relationship.characterAId);
    setCharacterBId(relationship.characterBId);
    setDescription(relationship.description);
  }

  function getCharacterName(id: string) {
    return (
      scenario.characterProfiles.find((character) => character.id === id)
        ?.name ?? "Unknown character"
    );
  }

  function removeRelationship(id: string) {
    onUpdate(
      scenario.relationships.filter(
        (relationship) => relationship.id !== id
      )
    );

    if (editingId === id) {
      resetForm();
    }
  }

  return (
    <section className="rounded-2xl border border-white/[0.07] bg-[#17151f] p-5">
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-white">
          Character Relationships
        </h2>

        <p className="mt-1 text-sm text-zinc-500">
          Optionally define existing relationships between characters.
          Relationships can also develop naturally through the story.
        </p>
      </div>

      {scenario.characterProfiles.length < 2 ? (
        <p className="text-sm text-zinc-500">
          You need at least two characters to create a relationship.
        </p>
      ) : (
        <div className="mb-6 space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <select
              value={characterAId}
              onChange={(event) => setCharacterAId(event.target.value)}
              className={inputClass}
            >
              <option value="">Select first character</option>

              {scenario.characterProfiles.map((character) => (
                <option key={character.id} value={character.id}>
                  {character.name}
                </option>
              ))}
            </select>

            <select
              value={characterBId}
              onChange={(event) => setCharacterBId(event.target.value)}
              className={inputClass}
            >
              <option value="">Select second character</option>

              {scenario.characterProfiles
                .filter((character) => character.id !== characterAId)
                .map((character) => (
                  <option key={character.id} value={character.id}>
                    {character.name}
                  </option>
                ))}
            </select>
          </div>

          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Describe their relationship..."
            rows={3}
            className={inputClass}
          />

          <div className="flex gap-2">
            <button
              type="button"
              onClick={addRelationship}
              disabled={
                !characterAId ||
                !characterBId ||
                !description.trim()
              }
              className={buttonClass}
            >
              {editingId ? "Save Changes" : "Add Relationship"}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="rounded-xl border border-white/10 px-4 py-2 text-sm text-zinc-400 hover:text-white cursor-pointer"
              >
                Cancel
              </button>
            )}
          </div>
        </div>
      )}

      <div className="space-y-3">
        {scenario.relationships.map((relationship) => (
          <div
            key={relationship.id}
            className="flex items-start justify-between gap-4 rounded-xl border border-white/[0.06] bg-[#121019] p-4"
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-medium text-white">
                  {getCharacterName(relationship.characterAId)}
                </span>

                <span className="text-purple-400">↔</span>

                <span className="font-medium text-white">
                  {getCharacterName(relationship.characterBId)}
                </span>
              </div>

              <p className="mt-2 text-sm text-zinc-500">
                {relationship.description}
              </p>
            </div>

            <div className="flex shrink-0 gap-3">
              <button
                type="button"
                onClick={() => startEditing(relationship)}
                className="text-sm text-purple-400 hover:text-purple-300 cursor-pointer"
              >
                Edit
              </button>

              <button
                type="button"
                onClick={() => removeRelationship(relationship.id)}
                className="text-sm text-red-400 hover:text-red-300 cursor-pointer"
              >
                Remove
              </button>
            </div>
          </div>
        ))}

        {scenario.relationships.length === 0 && (
          <p className="text-sm text-zinc-500">
            No relationships recorded yet. You can define existing
            connections manually or let them develop through conversations.
          </p>
        )}
      </div>
    </section>
  );
}

export default RelationshipManager;
