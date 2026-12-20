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

      <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
        <ConversationPanel
          scenario={scenario}
          onSendMessage={(content) => onSendMessage(content)}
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

        <ScenarioSidebar
          scenario={scenario}
          onUpdateCharacters={onUpdateCharacters}
        />
      </div>
    </div>
  );
}