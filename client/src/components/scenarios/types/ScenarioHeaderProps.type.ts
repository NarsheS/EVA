import type { Scenario } from "../../../types/Scenario.type";

type ScenarioHeaderProps = {
  scenario: Scenario;
  onRename: () => void;
  onDelete: () => void;
};

export type { ScenarioHeaderProps };