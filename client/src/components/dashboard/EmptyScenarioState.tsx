function EmptyScenarioState({
  onCreate,
}: {
    onCreate: () => void;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-white/10 px-6 py-16 text-center">
      <div className="text-3xl">✦</div>

      <h3 className="mt-4 font-medium">
        Your story starts here
      </h3>

      <p className="mt-2 text-sm text-zinc-500">
        You haven't created any scenarios yet.
      </p>

      <button
        onClick={onCreate}
        className="mt-6 rounded-lg bg-violet-500 px-4 py-2.5 text-sm font-medium transition hover:bg-violet-400"
      >
        Create your first scenario
      </button>
    </div>
  );
}

export default EmptyScenarioState;