import type { Scenario } from "../../../types/Scenario.type";

type ScenarioLibraryProps = {
  scenarios: Scenario[];
  onCreate: () => void;
  onOpen: (id: string) => void;
  onDelete: (id: string) => void;
};

export type { ScenarioLibraryProps };