type ChatMessage = {
  id: string;
  sender: string;
  senderType: "player" | "character" | "system";
  content: string;
  createdAt: string;
};

export type { ChatMessage };