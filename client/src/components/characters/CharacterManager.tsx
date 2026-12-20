
import { useState } from "react";
import type { CharacterProfile } from "../../types/CharacterProfile.type";
import CharacterCard from "./CharacterCard";
import CharacterForm from "./CharacterForm";


function CharacterManager({ characters, onChange }: {
  characters: CharacterProfile[];
  onChange: (characters: CharacterProfile[]) => void;
}) {
  const [formOpen, setFormOpen] = useState(false);
  const [editingCharacter, setEditingCharacter] =
    useState<CharacterProfile | null>(null);

  function startNewCharacter() {
    setEditingCharacter(null);
    setFormOpen(true);
  }

  function startEditing(character: CharacterProfile) {
    setEditingCharacter(character);
    setFormOpen(true);
  }

  function closeForm() {
    setFormOpen(false);
    setEditingCharacter(null);
  }

  function saveCharacter(draft: CharacterProfile) {
    const updatedCharacter = {
      ...draft,
      id: editingCharacter?.id ?? crypto.randomUUID(),
      name: draft.name.trim(),
    };

    if (editingCharacter) {
      onChange(
        characters.map((character) =>
          character.id === editingCharacter.id
            ? updatedCharacter
            : character
        )
      );
    } else {
      onChange([...characters, updatedCharacter]);
    }

    closeForm();
  }

  function removeCharacter(id: string) {
    const character = characters.find((item) => item.id === id);
    if (!character) return;

    const confirmed = window.confirm(
      `Remove ${character.name} from this scenario?`
    );

    if (!confirmed) return;

    onChange(characters.filter((item) => item.id !== id));
  }

  return (
    <section className="rounded-2xl border border-white/[0.07] bg-[#121019] p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="font-medium">Characters</h3>
          <p className="mt-1 text-xs text-zinc-500">
            Manage the people in your story.
          </p>
        </div>

        <button
          onClick={startNewCharacter}
          className="rounded-lg bg-violet-500/10 px-3 py-2 text-xs font-medium text-violet-300 transition hover:bg-violet-500/20"
        >
          + Add
        </button>
      </div>

      <div className="mt-5 space-y-3">
        {characters.length === 0 ? (
          <div className="rounded-xl border border-dashed border-white/10 px-4 py-8 text-center">
            <p className="text-sm text-zinc-400">No characters yet</p>
            <p className="mt-2 text-xs text-zinc-600">
              Start building your cast.
            </p>
          </div>
        ) : (
          characters.map((character) => (
            <CharacterCard
              key={character.id}
              character={character}
              onEdit={() => startEditing(character)}
              onRemove={() => removeCharacter(character.id)}
            />
          ))
        )}
      </div>

      {formOpen && (
        <CharacterForm
          key={editingCharacter?.id ?? "new"}
          character={editingCharacter}
          onSave={saveCharacter}
          onCancel={closeForm}
        />
      )}
    </section>
  );
}

export default CharacterManager;
