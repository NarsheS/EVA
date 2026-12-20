function WelcomeSection({
  onCreate,
}: {
    onCreate: () => void;
}) {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-violet-400/10 bg-gradient-to-br from-[#211631] via-[#171321] to-[#111018] p-8 md:p-12">
      <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-violet-600/15 blur-[100px]" />

      <div className="relative z-10 max-w-2xl">
        <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1.5 text-xs text-violet-300">
          <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
          Your stories, your worlds
        </span>

        <h1 className="text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
          Every story begins
          <br />
          <span className="text-violet-300">somewhere.</span>
        </h1>

        <p className="mt-5 max-w-lg text-sm leading-7 text-zinc-400 md:text-base">
          Create living worlds, meet unique characters, and explore stories
          that evolve with every decision you make.
        </p>

        <button
          onClick={onCreate}
          className="mt-8 inline-flex items-center gap-3 rounded-xl bg-violet-500 px-5 py-3 text-sm font-medium text-white shadow-lg shadow-violet-950/40 transition hover:bg-violet-400"
        >
          <span className="text-lg">+</span>
          Create a scenario
        </button>
      </div>

      <div className="pointer-events-none absolute bottom-0 right-8 hidden h-64 w-64 items-center justify-center md:flex">
        <div className="absolute h-52 w-52 rounded-full border border-violet-300/10" />
        <div className="absolute h-40 w-40 rounded-full border border-violet-300/10" />
        <div className="absolute h-28 w-28 rounded-full border border-violet-300/10" />
        <div className="h-16 w-16 rounded-2xl border border-violet-300/20 bg-violet-400/10 shadow-2xl shadow-violet-500/20 backdrop-blur-xl" />
      </div>
    </section>
  );
}

export default WelcomeSection;