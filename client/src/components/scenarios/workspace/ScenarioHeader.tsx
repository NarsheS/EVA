import type { ScenarioHeaderProps } from "../types/ScenarioHeaderProps.type";


function ScenarioHeader({
  scenario,
  onRename,
  onDelete,
}: ScenarioHeaderProps) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div>
        <button
          onClick={onRename}
          className="mb-3 text-xs text-zinc-500 transition hover:text-violet-300"
        >
          ✎ Rename scenario
        </button>

        <h1 className="text-3xl font-semibold tracking-tight">
          {scenario.title}
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-7 text-zinc-500">
          {scenario.description}
        </p>
      </div>

      <button
        onClick={onDelete}
        className="rounded-lg border border-red-400/10 px-3 py-2 text-xs text-red-400/70 transition hover:border-red-400/30 hover:bg-red-400/10 hover:text-red-300"
      >
        Delete scenario
      </button>
    </div>
  );
}

export default ScenarioHeader;