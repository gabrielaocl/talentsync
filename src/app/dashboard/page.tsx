import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/auth";

export default async function DashboardPage() {
  const session = await requireSession();
  const organization = await prisma.organization.findUnique({
    where: { slug: session.organizationSlug },
    include: { users: true, candidates: true },
  });

  const userCount = organization?.users.length ?? 0;
  const candidateCount = organization?.candidates.length ?? 0;
  const users = organization?.users.map((user) => ({
    name: user.name ?? user.email,
    email: user.email,
    role: user.role,
  })) ?? [];
  const candidates = organization?.candidates.slice(0, 3).map((candidate) => ({
    firstName: candidate.firstName,
    lastName: candidate.lastName,
    email: candidate.email ?? "n/a",
    phone: candidate.phone ?? "n/a",
    status: candidate.status,
  })) ?? [];
  const canManageUsers = session.role === "ADMIN";

  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-6 rounded-[2rem] border border-slate-200/90 bg-white p-8 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.28em] text-slate-600">TalentSync Dashboard</p>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              Welcome back, {session.name}
            </h1>
            <p className="max-w-2xl text-sm leading-7 text-slate-600">
              You are signed in as <strong>{session.role}</strong> for <strong>{session.organization}</strong>.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="/sign-out" className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100">
              Sign out
            </a>
            <span className="inline-flex items-center justify-center rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white">
              {userCount} users
            </span>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-[2rem] border border-slate-200/90 bg-white p-6 shadow-sm">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-600">Organization</p>
            <h2 className="mt-4 text-3xl font-semibold text-slate-950">{session.organization}</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Role-aware views and secure access are active across the TalentSync platform.
            </p>
          </div>

          <div className="rounded-[2rem] border border-slate-200/90 bg-white p-6 shadow-sm">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-600">Candidate pipeline</p>
            <p className="mt-4 text-5xl font-semibold text-slate-950">{candidateCount}</p>
            <p className="mt-3 text-sm leading-7 text-slate-600">Candidates currently tracked in the organization pipeline.</p>
          </div>

          <div className="rounded-[2rem] border border-slate-200/90 bg-white p-6 shadow-sm">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-600">Permissions</p>
            <p className="mt-4 text-5xl font-semibold text-slate-950">{session.role}</p>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              {canManageUsers ? "Admins can manage users, settings, and candidate flows." : "Recruiters and viewers have scoped access for safe collaboration."}
            </p>
          </div>
        </div>

        <section className="mt-10 grid gap-6 xl:grid-cols-[1.4fr_1fr]">
          <div className="rounded-[2rem] border border-slate-200/90 bg-white p-6 shadow-sm">
            <div className="mb-6">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-600">Candidate snapshot</p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-950">Recent activity</h2>
            </div>

            <div className="space-y-4">
              {candidates.length ? (
                candidates.map((candidate) => (
                  <div key={`${candidate.firstName}-${candidate.lastName}`} className="rounded-3xl border border-slate-200/90 bg-slate-50 p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-semibold text-slate-950">{candidate.firstName} {candidate.lastName}</p>
                        <p className="mt-1 text-sm text-slate-600">{candidate.email} · {candidate.phone}</p>
                      </div>
                      <span className="rounded-full bg-slate-950 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white">
                        {candidate.status}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-slate-600">No candidates available yet.</p>
              )}
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200/90 bg-white p-6 shadow-sm">
            <div className="mb-6">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-600">Team access</p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-950">User roster</h2>
            </div>
            <div className="space-y-4">
              {users.length ? (
                users.map((user) => (
                  <div key={user.email} className="rounded-3xl border border-slate-200/90 bg-slate-50 p-5">
                    <p className="font-semibold text-slate-950">{user.name}</p>
                    <p className="mt-1 text-sm text-slate-600">{user.email}</p>
                    <p className="mt-2 text-xs uppercase tracking-[0.2em] text-slate-500">{user.role}</p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-slate-600">No users found for this team.</p>
              )}
            </div>
            {canManageUsers ? (
              <div className="mt-6 rounded-3xl bg-slate-950 px-5 py-4 text-sm text-white">
                Admin access enabled: manage users, organization settings, and candidate workflows.
              </div>
            ) : null}
          </div>
        </section>
      </div>
    </main>
  );
}
