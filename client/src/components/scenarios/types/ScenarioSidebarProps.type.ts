import type { Scenario } from "../../../types/Scenario.type";
import type { CharacterProfile } from "../../../types/CharacterProfile.type";

type ScenarioSidebarProps = {
  scenario: Scenario;
  onUpdateCharacters: (characters: CharacterProfile[]) => void;
};

export type { ScenarioSidebarProps };