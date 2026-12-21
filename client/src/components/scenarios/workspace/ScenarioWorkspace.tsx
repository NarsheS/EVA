
import type { WorkspaceProps } from "../types/WorkspaceProps.type";

import ScenarioHeader from "./ScenarioHeader";
import ScenarioStats from "./ScenarioStats";
import ConversationPanel from "./ConversationPanel";
import ScenarioSidebar from "./ScenarioSidebar";
import ScenarioInfoPanel from "./ScenarioInfoPanel";
import RelationshipManager from "./RelationshipManager";

export default function ScenarioWorkspace({
  scenario,
  onRename,
  onDelete,
  onUpdateCharacters,
  onUpdateScenarioInfo,
  onSendMessage,
}: WorkspaceProps) {
  return (
    <div className="space-y-8">
      <ScenarioHeader
        scenario={scenario}
        onRename={onRename}
        onDelete={onDelete}
      />

      <ScenarioStats scenario={scenario} />

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div className="min-w-0 space-y-6">
          <ConversationPanel
            scenario={scenario}
            onSendMessage={onSendMessage}
          />

          <ScenarioInfoPanel
            scenario={scenario}
            onUpdate={onUpdateScenarioInfo}
          />

          <RelationshipManager
            scenario={scenario}
            onUpdate={(relationships) =>
              onUpdateScenarioInfo({ relationships })
            }
          />
        </div>

        <ScenarioSidebar
          scenario={scenario}
          onUpdateCharacters={onUpdateCharacters}
        />
      </div>
    </div>
  );
}
