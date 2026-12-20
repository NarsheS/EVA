import InfoCard from "../details/InfoCard";
import type { ScenarioStatsProps } from "../types/ScenarioStatsProps.type";


function ScenarioStats({
  scenario,
}: ScenarioStatsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <InfoCard
        label="Characters"
        value={String(scenario.characters)}
        icon="♙"
      />

      <InfoCard
        label="Scenario status"
        value={scenario.status}
        icon="◈"
      />

      <InfoCard
        label="Last updated"
        value={scenario.updatedAt}
        icon="◷"
      />
    </div>
  );
}

export default ScenarioStats;