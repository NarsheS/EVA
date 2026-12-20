import type { DashboardProps } from "./types/DashboardProps.type";

import WelcomeSection from "./WelcomeSection";
import ScenarioLibrary from "./ScenarioLibrary";

export default function HomeDashboard({
  scenarios,
  onCreate,
  onOpen,
  onDelete,
}: DashboardProps) {
  return (
    <div className="space-y-12">
      <WelcomeSection onCreate={onCreate} />

      <ScenarioLibrary
        scenarios={scenarios}
        onCreate={onCreate}
        onOpen={onOpen}
        onDelete={onDelete}
      />

      <div className="border-t border-white/[0.06] pt-6 text-xs text-zinc-600">
        Your workspace · Scenario Companion
      </div>
    </div>
  );
}