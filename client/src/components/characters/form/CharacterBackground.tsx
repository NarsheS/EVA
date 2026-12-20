
import type { CharacterFormFieldsProps } from "./types";
import { inputClass, labelClass } from "./formStyles";

function CharacterBackground({
  draft,
  updateField,
}: CharacterFormFieldsProps) {
  return (
    <>
      <div>
        <label className={labelClass}>Appearance</label>
        <textarea
          className={`${inputClass} min-h-20 resize-y`}
          value={draft.appearance}
          onChange={(event) => updateField("appearance", event.target.value)}
          placeholder="Describe the character's physical appearance..."
          maxLength={2000}
        />
      </div>

      <div>
        <label className={labelClass}>Personality</label>
        <textarea
          className={`${inputClass} min-h-20 resize-y`}
          value={draft.personality}
          onChange={(event) => updateField("personality", event.target.value)}
          placeholder="What are they like? How do they behave?"
          maxLength={2000}
        />
      </div>

      <div>
        <label className={labelClass}>Background</label>
        <textarea
          className={`${inputClass} min-h-20 resize-y`}
          value={draft.background}
          onChange={(event) => updateField("background", event.target.value)}
          placeholder="Their history, relationships and important details..."
          maxLength={3000}
        />
      </div>
    </>
  );
}

export default CharacterBackground;