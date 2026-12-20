
import type { Scenario } from "../../../../types/Scenario.type";

export type LocationEntry = Scenario["locations"][number];
export type EventEntry = Scenario["events"][number];
export type MemoryEntry = Scenario["memories"][number];

export type InfoSection = "locations" | "events" | "memories";

export type ScenarioInfoUpdate = Partial<
  Pick<Scenario, "locations" | "events" | "memories">
>;

export interface ScenarioInfoSectionProps {
  scenario: Scenario;
  onUpdate: (updates: ScenarioInfoUpdate) => void;
}
