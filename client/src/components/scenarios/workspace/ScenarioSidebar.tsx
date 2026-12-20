
import CharacterManager from "../../characters/CharacterManager";
import DetailItem from "../details/DetailItem";
import type { ScenarioSidebarProps } from "../types/ScenarioSidebarProps.type";

function ScenarioSidebar({
  scenario,
  onUpdateCharacters,
}: ScenarioSidebarProps) {
  return (
    <aside className="space-y-4">
      <CharacterManager
        characters={scenario.characterProfiles}
        onChange={onUpdateCharacters}
      />

      {/* Scenario overview */}
      <div className="rounded-2xl border border-white/[0.07] bg-[#121019] p-5">
        <h3 className="font-medium">Scenario overview</h3>

        <p className="mt-2 text-xs leading-5 text-zinc-500">
          An overview of the world as it develops through your
          conversations.
        </p>

        <div className="mt-5 space-y-4">
          <DetailItem
            label="Characters"
            value={`${scenario.characterProfiles.length} registered`}
          />

          <DetailItem
            label="Locations"
            value={`${scenario.locations.length} discovered`}
          />

          <DetailItem
            label="Important events"
            value={`${scenario.events.length} recorded`}
          />

          <DetailItem
            label="Memories"
            value={`${scenario.memories.length} stored`}
          />
        </div>
      </div>
    </aside>
  );
}

export default ScenarioSidebar;
