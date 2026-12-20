type CharacterProfile = {
  id: string;
  name: string;
  role: "player" | "ai";
  age: string;
  appearance: string;
  personality: string;
  background: string;

  goals: string[];
  traits: string[];
  speechStyle: string;

  knowledge: string[];
  secrets: string[];
};

export type {CharacterProfile};