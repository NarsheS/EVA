import type { Scenario } from "../../../types/Scenario.type";

type DashboardProps = {
  scenarios: Scenario[];
  onCreate: () => void;
  onOpen: (id: string) => void;
  onDelete: (id: string) => void;
};

export type {DashboardProps};