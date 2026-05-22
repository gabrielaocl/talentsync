import { FeatureCard } from "@/components/marketing/FeatureCard";
import { HeroSection } from "@/components/marketing/HeroSection";

const features = [
  {
    title: "Modular SaaS architecture",
    description:
      "A clean folder structure that separates integration logic, auth, data, and UI so the platform scales cleanly across teams.",
    accent: "Architecture",
  },
  {
    title: "PostgreSQL + Prisma foundation",
    description:
      "A real relational schema and Prisma client setup that prepares TalentSync for enterprise data, identity, and candidate sync workflows.",
    accent: "Database",
  },
  {
    title: "Enterprise-ready landing page",
    description:
      "Designed for a recruiting implementation platform with polished messaging, feature clarity, and a developer-friendly onboarding experience.",
    accent: "UI",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <div className="mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:px-12">
        <header className="flex flex-col gap-6 pb-10 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.28em] text-slate-600">
              TalentSync
            </p>
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
              Build a realistic enterprise recruiting integration platform.
            </h1>
          </div>
          <div className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 shadow-sm">
            Phase 1: SaaS Foundation
          </div>
        </header>

        <HeroSection />

        <section className="mt-16 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <div className="rounded-[2rem] border border-slate-200/90 bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-950">
              Why this matters for a Solutions Engineer
            </h2>
            <p className="mt-4 leading-8 text-slate-600">
              TalentSync is purpose-built to demonstrate realistic implementation patterns: SaaS onboarding, secure identity, relational data models, and integration-ready APIs. This foundation gives you a strong base to discuss enterprise architecture, troubleshooting, and system design in interviews.
            </p>
            <div className="mt-8 space-y-5 text-sm text-slate-700">
              <div className="rounded-3xl bg-slate-50 p-5">
                <strong className="block font-semibold">Enterprise UI</strong>
                A polished entry page and layout that feel like a professional B2B product.
              </div>
              <div className="rounded-3xl bg-slate-50 p-5">
                <strong className="block font-semibold">Structured repo</strong>
                A developer-first folder layout that keeps authentication, data, and integrations separated.
              </div>
              <div className="rounded-3xl bg-slate-50 p-5">
                <strong className="block font-semibold">Deploy-ready setup</strong>
                Scripts for Prisma, Next.js build, and environment configuration so the app can move to Vercel smoothly.
              </div>
            </div>
          </div>

          <div className="grid gap-6">
            {features.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </section>

        <section id="roadmap" className="mt-16 rounded-[2rem] border border-slate-200/90 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-950">Phase 1 roadmap</h2>
          <ul className="mt-6 space-y-4 text-slate-700">
            <li className="flex gap-3">
              <span className="mt-1 h-2.5 w-2.5 rounded-full bg-slate-950"></span>
              Initialize the Next.js app with Tailwind in a production-style structure.
            </li>
            <li className="flex gap-3">
              <span className="mt-1 h-2.5 w-2.5 rounded-full bg-slate-950"></span>
              Add PostgreSQL and Prisma for schema-driven enterprise persistence.
            </li>
            <li className="flex gap-3">
              <span className="mt-1 h-2.5 w-2.5 rounded-full bg-slate-950"></span>
              Create a clean professional landing page and repo orientation.
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
