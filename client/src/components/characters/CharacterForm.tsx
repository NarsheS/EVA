
"use client";

import { useState } from "react";
import type { SubmitEvent } from "react";
import type { CharacterProfile } from "../../types/CharacterProfile.type";

import CharacterBasicInfo from "./form/CharacterBasicInfo";
import CharacterBackground from "./form/CharacterBackground";
import CharacterDevelopment from "./form/CharacterDevelopment";
import CharacterFormActions from "./form/CharacterFormActions";

const emptyCharacter: CharacterProfile = {
  id: "",
  name: "",
  role: "ai",
  age: "",
  appearance: "",
  personality: "",
  background: "",
  goals: [],
  traits: [],
  speechStyle: "",
  knowledge: [],
  secrets: [],
};

function CharacterForm({
  character,
  onSave,
  onCancel,
}: {
  character: CharacterProfile | null;
  onSave: (character: CharacterProfile) => void;
  onCancel: () => void;
}) {
  const [draft, setDraft] = useState<CharacterProfile>(
    () => (character ? { ...character } : { ...emptyCharacter })
  );

  function updateField<K extends keyof CharacterProfile>(
    field: K,
    value: CharacterProfile[K]
  ) {
    setDraft((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!draft.name.trim()) return;

    onSave({
      ...draft,
      name: draft.name.trim(),
    });
  }

  return (
    <div className="mt-5 rounded-xl border border-violet-400/20 bg-[#171321] p-4">
      <h4 className="mb-5 font-medium">
        {character ? "Edit character" : "New character"}
      </h4>

      <form onSubmit={handleSubmit} className="space-y-4">
        <CharacterBasicInfo
          draft={draft}
          updateField={updateField}
        />

        <CharacterBackground
          draft={draft}
          updateField={updateField}
        />

        <CharacterDevelopment
          draft={draft}
          updateField={updateField}
        />

        <CharacterFormActions
          onCancel={onCancel}
          disabled={!draft.name.trim()}
        />
      </form>
    </div>
  );
}

export default CharacterForm;
