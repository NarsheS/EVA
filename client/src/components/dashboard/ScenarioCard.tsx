import type { ScenarioCardProps } from "./types/ScenarioCardProps.type";


function ScenarioCard({
  scenario,
  onOpen,
  onDelete,
}: ScenarioCardProps) {
  return (
    <article className="group relative flex min-h-64 flex-col rounded-2xl border border-white/[0.07] bg-[#121019] p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-400/30 hover:bg-[#171321]">
      <div className="mb-6 flex items-start justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/10 bg-violet-500/10 text-xl text-violet-300">
          ✧
        </div>

        <div className="flex items-center gap-2">
          <span
            className={`rounded-full px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider ${
              scenario.status === "active"
                ? "bg-emerald-400/10 text-emerald-400"
                : "bg-zinc-400/10 text-zinc-400"
            }`}
          >
            {scenario.status}
          </span>

          <button
            onClick={() => onDelete(scenario.id)}
            title="Delete scenario"
            className="rounded-lg border border-red-400/10 px-2.5 py-1 text-[10px] text-red-400/70 transition hover:border-red-400/30 hover:bg-red-400/10 hover:text-red-300"
          >
            Delete
          </button>
        </div>
      </div>

      <h3 className="text-lg font-semibold transition group-hover:text-violet-200">
        {scenario.title}
      </h3>

      <p className="mt-2 line-clamp-2 text-sm leading-6 text-zinc-500">
        {scenario.description}
      </p>

      <div className="mt-auto flex items-center justify-between pt-7">
        <div className="flex items-center gap-3 text-xs text-zinc-500">
          <span>♙ {scenario.characters} characters</span>
          <span>·</span>
          <span>{scenario.updatedAt}</span>
        </div>

        <button
          onClick={() => onOpen(scenario.id)}
          className="rounded-lg bg-white/[0.06] px-3 py-2 text-xs font-medium text-zinc-300 transition hover:bg-violet-500 hover:text-white"
        >
          Open →
        </button>
      </div>
    </article>
  );
}

export default ScenarioCard;