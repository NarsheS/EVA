
import type { CharacterProfile } from "../../../types/CharacterProfile.type";

export type UpdateCharacterField = <K extends keyof CharacterProfile>(
  field: K,
  value: CharacterProfile[K]
) => void;

export interface CharacterFormFieldsProps {
  draft: CharacterProfile;
  updateField: UpdateCharacterField;
}