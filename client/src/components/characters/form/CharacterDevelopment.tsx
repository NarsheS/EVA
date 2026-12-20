
import { useState } from "react";
import type { CharacterFormFieldsProps } from "./types";
import { inputClass, labelClass } from "./formStyles";

function parseList(value: string): string[] {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function CharacterDevelopment({
  draft,
  updateField,
}: CharacterFormFieldsProps) {
  const [listFields, setListFields] = useState(() => ({
    goals: draft.goals.join(", "),
    traits: draft.traits.join(", "),
    knowledge: draft.knowledge.join(", "),
    secrets: draft.secrets.join(", "),
  }));

  function updateListField(
    field: keyof typeof listFields,
    value: string
  ) {
    setListFields((current) => ({
      ...current,
      [field]: value,
    }));

    updateField(field, parseList(value));
  }

  return (
    <div className="space-y-4 border-t border-white/[0.07] pt-5">
      <div>
        <h4 className="font-medium text-zinc-200">
          Character Development
        </h4>
        <p className="mt-1 text-xs text-zinc-500">
          Define their motivations, behavior and individual knowledge.
        </p>
      </div>

      <div>
        <label className={labelClass}>Goals</label>
        <textarea
          className={`${inputClass} min-h-20 resize-y`}
          value={listFields.goals}
          onChange={(event) =>
            updateListField("goals", event.target.value)
          }
          placeholder="Build a family, find a new job, travel..."
        />
        <p className="mt-1 text-xs text-zinc-600">
          Separate multiple goals with commas.
        </p>
      </div>

      <div>
        <label className={labelClass}>Personality Traits</label>
        <textarea
          className={`${inputClass} min-h-20 resize-y`}
          value={listFields.traits}
          onChange={(event) =>
            updateListField("traits", event.target.value)
          }
          placeholder="Patient, curious, stubborn, affectionate..."
        />
      </div>

      <div>
        <label className={labelClass}>Speech Style</label>
        <textarea
          className={`${inputClass} min-h-20 resize-y`}
          value={draft.speechStyle}
          onChange={(event) =>
            updateField("speechStyle", event.target.value)
          }
          placeholder="Describe how this character speaks..."
        />
      </div>

      <div>
        <label className={labelClass}>Knowledge</label>
        <textarea
          className={`${inputClass} min-h-20 resize-y`}
          value={listFields.knowledge}
          onChange={(event) =>
            updateListField("knowledge", event.target.value)
          }
          placeholder="Things this character knows..."
        />
        <p className="mt-1 text-xs text-zinc-600">
          These details belong specifically to this character.
        </p>
      </div>

      <div>
        <label className={labelClass}>Secrets</label>
        <textarea
          className={`${inputClass} min-h-20 resize-y`}
          value={listFields.secrets}
          onChange={(event) =>
            updateListField("secrets", event.target.value)
          }
          placeholder="Things this character keeps hidden..."
        />
        <p className="mt-1 text-xs text-zinc-600">
          Other characters should not automatically know these details.
        </p>
      </div>
    </div>
  );
}

export default CharacterDevelopment;
