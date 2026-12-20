import type { Scenario } from "../../../types/Scenario.type";
import type { CharacterProfile } from "../../../types/CharacterProfile.type";

type WorkspaceProps = {
  scenario: Scenario;
  onRename: () => void;
  onDelete: () => void;
  onUpdateCharacters: (characters: CharacterProfile[]) => void;
  onUpdateScenarioInfo: (
    updates: Partial<
      Pick<Scenario, "locations" | "events" | "memories" | "relationships">
    >
  ) => void;
  onSendMessage: (content: string) => void;
};

export type {WorkspaceProps};