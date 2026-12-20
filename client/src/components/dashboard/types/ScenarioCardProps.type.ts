import type { Scenario } from "../../../types/Scenario.type";

type ScenarioCardProps = {
  scenario: Scenario;
  onOpen: (id: string) => void;
  onDelete: (id: string) => void;
};

export type { ScenarioCardProps };