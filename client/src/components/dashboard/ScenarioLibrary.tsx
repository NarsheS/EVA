import ScenarioCard from "./ScenarioCard";
import EmptyScenarioState from "./EmptyScenarioState";
import type { ScenarioLibraryProps } from "./types/ScenarioLibraryProps.type";


function ScenarioLibrary({
  scenarios,
  onCreate,
  onOpen,
  onDelete,
}: ScenarioLibraryProps) {
  return (
    <section>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-violet-400">
            Your collection
          </p>

          <h2 className="mt-2 text-2xl font-semibold">
            Your scenarios
          </h2>

          <p className="mt-2 text-sm text-zinc-500">
            Continue an existing story or create a new one.
          </p>
        </div>

        <span className="text-xs text-zinc-500">
          {scenarios.length}{" "}
          {scenarios.length === 1 ? "scenario" : "scenarios"}
        </span>
      </div>

      {scenarios.length === 0 ? (
        <EmptyScenarioState onCreate={onCreate} />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {scenarios.map((scenario) => (
            <ScenarioCard
              key={scenario.id}
              scenario={scenario}
              onOpen={onOpen}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default ScenarioLibrary;