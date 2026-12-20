import type { CharacterProfile } from "./CharacterProfile.type";
import type { CharacterRelationship } from "./CharacterRelationship.type";
import type { ChatMessage } from "./ChatMessage.type";

type ScenarioLocation = {
  id: string;
  name: string;
  description: string;
};

type ScenarioEvent = {
  id: string;
  title: string;
  description: string;
  status: "upcoming" | "completed";
};

type ScenarioMemory = {
  id: string;
  title: string;
  content: string;
  importance: "low" | "medium" | "high";
};

type Scenario = {
  id: string;
  title: string;
  description: string;
  characters: number;
  updatedAt: string;
  status: "active" | "paused";
  genre: string;
  setting: string;
  tone: string;
  playerCharacter: string;
  otherCharacters: string[];
  characterProfiles: CharacterProfile[];
  messages: ChatMessage[];
  locations: ScenarioLocation[];
  events: ScenarioEvent[];
  memories: ScenarioMemory[];
  relationships: CharacterRelationship[];
};

export type {Scenario};