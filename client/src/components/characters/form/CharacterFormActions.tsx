function CharacterFormActions({
  onCancel,
  disabled,
}: {
    onCancel: () => void;
    disabled: boolean;
}) {
  return (
    <div className="flex justify-end gap-2 pt-2">
      <button
        type="button"
        onClick={onCancel}
        className="rounded-lg px-4 py-2 text-xs text-zinc-400 transition hover:bg-white/5"
      >
        Cancel
      </button>

      <button
        type="submit"
        disabled={disabled}
        className="rounded-lg bg-violet-500 px-4 py-2 text-xs font-medium text-white transition hover:bg-violet-400 disabled:opacity-40"
      >
        Save character
      </button>
    </div>
  );
}

export default CharacterFormActions;