export function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-slate-200/90 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 p-8 text-white shadow-2xl shadow-slate-900/10 sm:p-12">
      <div className="max-w-4xl">
        <p className="mb-4 inline-flex rounded-full bg-white/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.24em] text-white/80">
          Phase 1: SaaS foundation
        </p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          TalentSync is the implementation platform for enterprise recruiting integrations.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
          Build a real-world B2B SaaS foundation with modern architecture, role-aware identity, PostgreSQL data persistence, and clear integration-ready structure.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href="#foundation"
            className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
          >
            View architecture
          </a>
          <a
            href="#roadmap"
            className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
          >
            See roadmap
          </a>
        </div>
      </div>
    </section>
  );
}
