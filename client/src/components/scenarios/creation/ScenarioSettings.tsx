
import { inputClass, labelClass } from "./formStyles";

function ScenarioSettings({
  genre,
  setting,
  tone,
  onGenreChange,
  onSettingChange,
  onToneChange,
}: {
  genre: string;
  setting: string;
  tone: string;
  onGenreChange: (value: string) => void;
  onSettingChange: (value: string) => void;
  onToneChange: (value: string) => void;
}) {
  return (
    <section>
      <h3 className="mb-2 font-medium">02. World settings</h3>

      <p className="mb-5 text-xs leading-6 text-zinc-500">
        Optional guidance to help shape the atmosphere and
        direction of your scenario.
      </p>

      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label className={labelClass}>Genre</label>
          <select
            className={inputClass}
            value={genre}
            onChange={(e) => onGenreChange(e.target.value)}
          >
            <option>Drama</option>
            <option>Fantasy</option>
            <option>Romance</option>
            <option>Science Fiction</option>
            <option>Horror</option>
            <option>Adventure</option>
            <option>Slice of Life</option>
            <option>Mystery</option>
            <option>Other</option>
          </select>
        </div>

        <div>
          <label className={labelClass}>Setting</label>
          <select
            className={inputClass}
            value={setting}
            onChange={(e) => onSettingChange(e.target.value)}
          >
            <option>Modern</option>
            <option>Medieval</option>
            <option>Historical</option>
            <option>Futuristic</option>
            <option>Post-apocalyptic</option>
            <option>Fantasy World</option>
            <option>Other</option>
          </select>
        </div>

        <div>
          <label className={labelClass}>Tone</label>
          <select
            className={inputClass}
            value={tone}
            onChange={(e) => onToneChange(e.target.value)}
          >
            <option>Realistic</option>
            <option>Casual</option>
            <option>Dramatic</option>
            <option>Dark</option>
            <option>Lighthearted</option>
            <option>Emotional</option>
            <option>Serious</option>
          </select>
        </div>
      </div>
    </section>
  );
}

export default ScenarioSettings;
