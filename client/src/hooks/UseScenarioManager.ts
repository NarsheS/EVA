
import { useState } from "react";
import type { Scenario } from "../types/Scenario.type";
import type { CharacterProfile } from "../types/CharacterProfile.type";
import type { ChatMessage } from "../types/ChatMessage.type";
import initialScenarios from "../setups/initialScenarios";

function useScenarioManager() {
  const [scenarios, setScenarios] = useState<Scenario[]>(initialScenarios);
  const [openTabs, setOpenTabs] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState("home");
  const [showCreateForm, setShowCreateForm] = useState(false);

  function openScenario(id: string) {
    setOpenTabs((current) =>
      current.includes(id) ? current : [...current, id]
    );
    setActiveTab(id);
  }

  function createScenario() {
    setShowCreateForm(true);
  }

  
  function saveScenario(data: {
    title: string;
    description: string;
    genre: string;
    setting: string;
    tone: string;
    playerCharacter: string;
    otherCharacters: string[];
  }) {
    const playerName = data.playerCharacter.trim() || "You";

    const otherCharacterNames = data.otherCharacters
      .map((name) => name.trim())
      .filter(Boolean);

    const characterProfiles: CharacterProfile[] = [
      {
        id: crypto.randomUUID(),
        name: playerName,
        role: "player",
        age: "",
        appearance: "",
        personality: "",
        background: "",
        goals: [],
        traits: [],
        speechStyle: "",
        knowledge: [],
        secrets: [],
      },
      ...otherCharacterNames.map((name) => ({
        id: crypto.randomUUID(),
        name,
        role: "ai" as const,
        age: "",
        appearance: "",
        personality: "",
        background: "",
        goals: [],
        traits: [],
        speechStyle: "",
        knowledge: [],
        secrets: [],
      })),
    ];

    const newScenario: Scenario = {
      id: crypto.randomUUID(),
      title: data.title,
      description: data.description,
      characters: characterProfiles.length,
      updatedAt: "Just now",
      status: "active",
      genre: data.genre,
      setting: data.setting,
      tone: data.tone,
      playerCharacter: playerName,
      otherCharacters: otherCharacterNames,
      characterProfiles,
      messages: [],
      locations: [],
      events: [],
      memories: [],
      relationships: [],
    };

    setScenarios((current) => [newScenario, ...current]);
    setOpenTabs((current) => [...current, newScenario.id]);
    setActiveTab(newScenario.id);
    setShowCreateForm(false);
  }


  function closeTab(id: string) {
    const nextTabs = openTabs.filter((tab) => tab !== id);
    setOpenTabs(nextTabs);

    if (activeTab === id) {
      setActiveTab(
        nextTabs.length > 0 ? nextTabs[nextTabs.length - 1] : "home"
      );
    }
  }

  function deleteScenario(id: string) {
    const scenario = scenarios.find((item) => item.id === id);
    if (!scenario) return;

    const confirmed = window.confirm(
      `Delete "${scenario.title}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    setScenarios((current) => current.filter((item) => item.id !== id));
    setOpenTabs((current) => current.filter((tab) => tab !== id));

    if (activeTab === id) {
      setActiveTab("home");
    }
  }

  function renameScenario(id: string) {
    const scenario = scenarios.find((item) => item.id === id);
    if (!scenario) return;

    const newTitle = window.prompt(
      "Enter a new scenario name:",
      scenario.title
    );

    if (!newTitle?.trim()) return;

    setScenarios((current) =>
      current.map((item) =>
        item.id === id ? { ...item, title: newTitle.trim() } : item
      )
    );
  }

  
  function updateCharacterProfiles(
    scenarioId: string,
    characterProfiles: CharacterProfile[]
  ) {
    setScenarios((current) =>
      current.map((scenario) =>
        scenario.id === scenarioId
          ? {
              ...scenario,
              characterProfiles,
              characters: characterProfiles.length,
              playerCharacter:
                characterProfiles.find(
                  (character) => character.role === "player"
                )?.name ?? "",
              otherCharacters: characterProfiles
                .filter((character) => character.role === "ai")
                .map((character) => character.name),

              // Remove relationships involving deleted characters
              relationships: scenario.relationships.filter(
                (relationship) =>
                  characterProfiles.some(
                    (character) =>
                      character.id === relationship.characterAId
                  ) &&
                  characterProfiles.some(
                    (character) =>
                      character.id === relationship.characterBId
                  )
              ),
            }
          : scenario
      )
    );
  }


  function updateScenarioInfo(
    scenarioId: string,
    updates: Partial<
      Pick<
        Scenario,
        "locations" | "events" | "memories" | "relationships"
      >
    >
  ) {
    setScenarios((current) =>
      current.map((scenario) =>
        scenario.id === scenarioId
          ? { ...scenario, ...updates, updatedAt: "Just now" }
          : scenario
      )
    );
  }

  function sendMessage(scenarioId: string, content: string) {
    const message: ChatMessage = {
      id: crypto.randomUUID(),
      sender: "You",
      senderType: "player",
      content,
      createdAt: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setScenarios((current) =>
      current.map((scenario) =>
        scenario.id === scenarioId
          ? {
              ...scenario,
              messages: [...scenario.messages, message],
              updatedAt: "Just now",
            }
          : scenario
      )
    );
  }

  return {
    scenarios,
    openTabs,
    activeTab,
    showCreateForm,

    setActiveTab,
    setShowCreateForm,

    openScenario,
    createScenario,
    saveScenario,
    closeTab,
    deleteScenario,
    renameScenario,
    updateCharacterProfiles,
    updateScenarioInfo,
    sendMessage,
  };
}

export default useScenarioManager;