type ScenarioCreationProps = {
  onCancel: () => void;
  onCreate: (data: {
    title: string;
    description: string;
    genre: string;
    setting: string;
    tone: string;
    playerCharacter: string;
    otherCharacters: string[];
  }) => void;
};

export type {ScenarioCreationProps};