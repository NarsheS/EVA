
import { inputClass, labelClass } from "./formStyles";

function ScenarioBasicInfo({
  title,
  description,
  onTitleChange,
  onDescriptionChange,
}: {
  title: string;
  description: string;
  onTitleChange: (value: string) => void;
  onDescriptionChange: (value: string) => void;
}) {
  return (
    <section>
      <h3 className="mb-2 font-medium">01. Basic information</h3>

      <p className="mb-5 text-xs leading-6 text-zinc-500">
        Establish the initial premise. You don't need to plan
        every detail; the world can develop as the story unfolds.
      </p>

      <div className="space-y-5">
        <div>
          <label className={labelClass}>Scenario title *</label>

          <input
            className={inputClass}
            placeholder="e.g. A New York Story"
            value={title}
            onChange={(e) => onTitleChange(e.target.value)}
            required
            maxLength={80}
          />
        </div>

        <div>
          <label className={labelClass}>Initial background *</label>

          <textarea
            className={`${inputClass} min-h-36 resize-y leading-7`}
            placeholder="Describe how the story begins, its initial circumstances, and anything important the AI should know..."
            value={description}
            onChange={(e) => onDescriptionChange(e.target.value)}
            required
            maxLength={5000}
          />

          <p className="mt-2 text-right text-xs text-zinc-600">
            {description.length}/5000
          </p>
        </div>
      </div>
    </section>
  );
}

export default ScenarioBasicInfo;
