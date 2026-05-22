import { FeatureCard } from "@/components/marketing/FeatureCard";
import { HeroSection } from "@/components/marketing/HeroSection";

const features = [
  {
    title: "Secure credential-based auth",
    description:
      "Real user sign-in backed by Prisma and password hashing, with role-aware access for admins, recruiters, and viewers.",
    accent: "Auth",
  },
  {
    title: "Candidate workflow management",
    description:
      "Create, track, and update candidate pipeline stages with a workflow-driven recruiter experience.",
    accent: "Workflow",
  },
  {
    title: "Admin team controls",
    description:
      "Manage users, roles, and organization settings from a dedicated Enterprise dashboard.",
    accent: "Admin",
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
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="/sign-in"
              className="inline-flex items-center justify-center rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Sign in to dashboard
            </a>
            <div className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 shadow-sm">
              Phase 2: Auth + Dashboard
            </div>
          </div>
        </header>

        <HeroSection />
        <section id="foundation" className="mt-16 rounded-[2rem] border border-slate-200/90 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-950">Phase 2 expansion</h2>
          <p className="mt-4 leading-8 text-slate-600">
            TalentSync now includes a mock enterprise sign-in flow, role-aware dashboard experience, and simple session-based access control to demonstrate an authenticated SaaS workflow.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            <div className="rounded-3xl border border-slate-200/90 bg-slate-50 p-6">
              <h3 className="text-lg font-semibold text-slate-950">Mock SSO sign-in</h3>
              <p className="mt-3 text-sm text-slate-600">Choose an Admin, Recruiter, or Viewer profile to explore permissions locally.</p>
            </div>
            <div className="rounded-3xl border border-slate-200/90 bg-slate-50 p-6">
              <h3 className="text-lg font-semibold text-slate-950">Role-based dashboard</h3>
              <p className="mt-3 text-sm text-slate-600">View candidate pipeline data and team access tailored to your role.</p>
            </div>
            <div className="rounded-3xl border border-slate-200/90 bg-slate-50 p-6">
              <h3 className="text-lg font-semibold text-slate-950">Enterprise-ready flow</h3>
              <p className="mt-3 text-sm text-slate-600">Built around safe server session handling and a polished enterprise landing experience.</p>
            </div>
          </div>
        </section>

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
