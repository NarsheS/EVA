
import type { CharacterFormFieldsProps } from "./types";
import { inputClass, labelClass } from "./formStyles";

function CharacterBasicInfo({
  draft,
  updateField,
}: CharacterFormFieldsProps) {
  return (
    <>
      <div>
        <label className={labelClass}>Character name *</label>
        <input
          className={inputClass}
          value={draft.name}
          onChange={(event) => updateField("name", event.target.value)}
          placeholder="Character name"
          maxLength={100}
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass}>Control</label>
          <select
            className={inputClass}
            value={draft.role}
            onChange={(event) =>
              updateField("role", event.target.value as "player" | "ai")
            }
          >
            <option value="player">Player</option>
            <option value="ai">AI controlled</option>
          </select>
        </div>

        <div>
          <label className={labelClass}>Age</label>
          <input
            className={inputClass}
            value={draft.age}
            onChange={(event) => updateField("age", event.target.value)}
            placeholder="e.g. 30"
            maxLength={30}
          />
        </div>
      </div>
    </>
  );
}

export default CharacterBasicInfo;