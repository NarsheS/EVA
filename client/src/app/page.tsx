
"use client";

import useScenarioManager from "../hooks/UseScenarioManager";
import ScenarioCreationForm from "../components/scenarios/creation/ScenarioCreationForm";
import ScenarioWorkspace from "../components/scenarios/workspace/ScenarioWorkspace";
import HomeDashboard from "../components/dashboard/HomeDashboard";

function Home() {
  const {
    scenarios,
    openTabs,
    activeTab,
    showCreateForm,
    setActiveTab,
    setShowCreateForm,
    openScenario,
    createScenario,
    saveScenario,
    closeTab,
    deleteScenario,
    renameScenario,
    updateCharacterProfiles,
    updateScenarioInfo,
    sendMessage,
  } = useScenarioManager();

  const activeScenario = scenarios.find(
    (scenario) => scenario.id === activeTab
  );


  return (
    <main className="min-h-screen bg-[#0b0a10] text-zinc-100">
      {/* Top navigation */}
      <header className="sticky top-0 z-30 border-b border-white/[0.07] bg-[#100e17]/95 backdrop-blur-xl">
        <div className="flex h-[68px] items-center justify-between px-5 md:px-10">
          <button
            onClick={() => setActiveTab("home")}
            className="flex items-center gap-3"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-purple-800 text-lg font-bold shadow-lg shadow-purple-950/40">
              S
            </div>
            <span className="text-lg font-semibold tracking-wide">
              Scenario<span className="text-violet-400">.</span>
            </span>
          </button>

          <div className="hidden items-center gap-2 text-xs text-zinc-500 sm:flex">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Local workspace
          </div>
        </div>

        {/* Scenario tabs */}
        <div className="flex items-center gap-1 overflow-x-auto px-5 md:px-10">
          <button
            onClick={() => setActiveTab("home")}
            className={`relative flex shrink-0 items-center gap-2 px-4 py-3 text-sm transition ${
              activeTab === "home"
                ? "text-white"
                : "text-zinc-500 hover:text-zinc-200"
            }`}
          >
            <span>⌂</span>
            Home
            {activeTab === "home" && (
              <span className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-violet-400" />
            )}
          </button>

          {openTabs.map((id) => {
            const scenario = scenarios.find((item) => item.id === id);
            if (!scenario) return null;

            return (
              <div
                key={id}
                className={`group relative flex shrink-0 items-center gap-2 border-l border-white/[0.06] px-4 py-3 text-sm transition ${
                  activeTab === id
                    ? "bg-white/[0.04] text-white"
                    : "text-zinc-500 hover:bg-white/[0.03] hover:text-zinc-200"
                }`}
              >
                <button
                  onClick={() => setActiveTab(id)}
                  className="max-w-40 truncate"
                  title={scenario.title}
                >
                  {scenario.title}
                </button>

                <button
                  onClick={() => closeTab(id)}
                  title="Close tab"
                  className="rounded p-0.5 text-zinc-600 opacity-70 transition hover:bg-white/10 hover:text-white sm:opacity-0 sm:group-hover:opacity-100"
                >
                  ×
                </button>

                {activeTab === id && (
                  <span className="absolute inset-x-0 bottom-0 h-0.5 bg-violet-400" />
                )}
              </div>
            );
          })}

          <button
            onClick={createScenario}
            title="Create scenario"
            className="ml-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-lg text-zinc-500 transition hover:bg-violet-500/15 hover:text-violet-300"
          >
            +
          </button>
        </div>
      </header>

      {/* Main content */}
      <div className="mx-auto max-w-7xl px-5 py-10 md:px-10 md:py-14">
        {activeTab === "home" ? (
          <HomeDashboard
            scenarios={scenarios}
            onCreate={createScenario}
            onOpen={openScenario}
            onDelete={deleteScenario}
          />
        ) : activeScenario ? (
          <ScenarioWorkspace
            scenario={activeScenario}
            onRename={() => renameScenario(activeScenario.id)}
            onDelete={() => deleteScenario(activeScenario.id)}
            onUpdateCharacters={(characters) =>
              updateCharacterProfiles(activeScenario.id, characters)
            }
            onUpdateScenarioInfo={(updates) => {
              updateScenarioInfo(activeScenario.id, updates)
            }}
            onSendMessage={(content) => {
              sendMessage(activeScenario.id, content)
            }}
          />
        ) : (
          <div className="py-20 text-center text-zinc-500">
            This scenario could not be found.
          </div>
        )}
      </div>

      {showCreateForm && (
        <ScenarioCreationForm
          onCancel={() => setShowCreateForm(false)}
          onCreate={saveScenario}
        />
      )}
    </main>
  );
}

export default Home;
