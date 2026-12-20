
import { inputClass, labelClass } from "./formStyles";

function ScenarioCharacters({
  playerCharacter,
  otherCharacters,
  onPlayerCharacterChange,
  onOtherCharactersChange,
}: {
  playerCharacter: string;
  otherCharacters: string;
  onPlayerCharacterChange: (value: string) => void;
  onOtherCharactersChange: (value: string) => void;
}) {
  return (
    <section>
      <h3 className="mb-2 font-medium">03. Characters</h3>

      <p className="mb-5 text-xs leading-6 text-zinc-500">
        You can establish your initial cast now or create and
        configure characters later.
      </p>

      <div className="space-y-5">
        <div>
          <label className={labelClass}>Your character (optional)</label>

          <input
            className={inputClass}
            placeholder="e.g. Alex"
            value={playerCharacter}
            onChange={(e) => onPlayerCharacterChange(e.target.value)}
            maxLength={80}
          />

          <p className="mt-2 text-xs text-zinc-600">
            The character you will control. You can configure
            their profile later.
          </p>
        </div>

        <div>
          <label className={labelClass}>Other characters (optional)</label>

          <input
            className={inputClass}
            placeholder="e.g. Maria, Daniel, Sarah"
            value={otherCharacters}
            onChange={(e) => onOtherCharactersChange(e.target.value)}
          />

          <p className="mt-2 text-xs text-zinc-600">
            Separate character names with commas. These characters
            will initially be designated as AI-controlled.
          </p>
        </div>
      </div>
    </section>
  );
}

export default ScenarioCharacters;
