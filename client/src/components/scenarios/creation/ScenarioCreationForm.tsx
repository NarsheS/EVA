
import { useState } from "react";
import type { SubmitEvent } from "react";
import type { ScenarioCreationProps } from "../types/ScenarioCreationProps.type";

import ScenarioBasicInfo from "./ScenarioBasicInfo";
import ScenarioSettings from "./ScenarioSettings";
import ScenarioCharacters from "./ScenarioCharacters";

function ScenarioCreationForm({
  onCancel,
  onCreate,
}: ScenarioCreationProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [genre, setGenre] = useState("Drama");
  const [setting, setSetting] = useState("Modern");
  const [tone, setTone] = useState("Realistic");
  const [playerCharacter, setPlayerCharacter] = useState("");
  const [otherCharacters, setOtherCharacters] = useState("");

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim() || !description.trim()) return;

    onCreate({
      title: title.trim(),
      description: description.trim(),
      genre,
      setting,
      tone,
      playerCharacter: playerCharacter.trim() || "You",
      otherCharacters: otherCharacters
        .split(",")
        .map((character) => character.trim())
        .filter(Boolean),
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-md">
      <div className="my-auto w-full max-w-3xl overflow-hidden rounded-3xl border border-white/10 bg-[#121019] shadow-2xl shadow-black/60">

        {/* Header */}
        <div className="flex items-start justify-between border-b border-white/[0.07] p-6 md:p-8">
          <div>
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-violet-400">
              New adventure
            </span>

            <h2 className="mt-2 text-2xl font-semibold">
              Create a scenario
            </h2>

            <p className="mt-2 text-sm text-zinc-500">
              Describe the world you want to explore.
            </p>
          </div>

          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg px-3 py-2 text-xl text-zinc-500 transition hover:bg-white/5 hover:text-white"
            aria-label="Close creation form"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="max-h-[65vh] space-y-8 overflow-y-auto p-6 md:p-8">

            <ScenarioBasicInfo
              title={title}
              description={description}
              onTitleChange={setTitle}
              onDescriptionChange={setDescription}
            />

            <ScenarioSettings
              genre={genre}
              setting={setting}
              tone={tone}
              onGenreChange={setGenre}
              onSettingChange={setSetting}
              onToneChange={setTone}
            />

            <ScenarioCharacters
              playerCharacter={playerCharacter}
              otherCharacters={otherCharacters}
              onPlayerCharacterChange={setPlayerCharacter}
              onOtherCharactersChange={setOtherCharacters}
            />

          </div>

          {/* Footer */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] p-6 md:px-8">
            <button
              type="button"
              onClick={onCancel}
              className="rounded-xl px-4 py-3 text-sm text-zinc-400 transition hover:bg-white/5 hover:text-white"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={!title.trim() || !description.trim()}
              className="rounded-xl bg-violet-500 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-violet-950/30 transition hover:bg-violet-400 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Create scenario →
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ScenarioCreationForm;
