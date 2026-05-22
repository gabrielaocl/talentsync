import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/auth";

interface DashboardUser {
  name: string;
  email: string;
  role: string;
}

interface DashboardCandidate {
  firstName: string;
  lastName: string;
  email?: string;
  phone?: string;
  status: string;
}

interface DashboardData {
  organizationName: string;
  userCount: number;
  candidateCount: number;
  users: DashboardUser[];
  candidates: DashboardCandidate[];
}

const fallbackDashboardData: DashboardData = {
  organizationName: "TalentSync Solutions",
  userCount: 3,
  candidateCount: 12,
  users: [
    { name: "Avery Lawson", email: "avery@talentsync.com", role: "ADMIN" },
    { name: "Jordan Lee", email: "jordan@talentsync.com", role: "RECRUITER" },
    { name: "Sam Rivera", email: "sam@talentsync.com", role: "VIEWER" },
  ],
  candidates: [
    { firstName: "Olivia", lastName: "Chen", email: "olivia.chen@example.com", phone: "(415) 555-0196", status: "new" },
    { firstName: "Marcus", lastName: "Hart", email: "marcus.hart@example.com", phone: "(212) 555-0142", status: "in review" },
    { firstName: "Priya", lastName: "Sharma", email: "priya.sharma@example.com", phone: "(310) 555-0120", status: "interview" },
  ],
};

async function getDashboardData(slug: string): Promise<DashboardData> {
  try {
    const organization = await prisma.organization.findUnique({
      where: { slug },
      include: {
        users: true,
        candidates: true,
      },
    });

    if (!organization) {
      return fallbackDashboardData;
    }

    return {
      organizationName: organization.name,
      userCount: organization.users.length,
      candidateCount: organization.candidates.length,
      users: organization.users.map((user) => ({
        name: user.name ?? user.email,
        email: user.email,
        role: user.role,
      })),
      candidates: organization.candidates.map((candidate) => ({
        firstName: candidate.firstName,
        lastName: candidate.lastName,
        email: candidate.email ?? "n/a",
        phone: candidate.phone ?? "n/a",
        status: candidate.status,
      })),
    };
  } catch {
    return fallbackDashboardData;
  }
}

export default async function DashboardPage() {
  const session = requireSession();
  const dashboardData = await getDashboardData(session.organizationSlug);
  const canManageUsers = session.role === "ADMIN";

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10 text-slate-950 sm:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-6 rounded-[2rem] border border-slate-200/90 bg-white p-8 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.28em] text-slate-600">TalentSync Dashboard</p>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              Welcome back, {session.name}
            </h1>
            <p className="max-w-2xl text-sm leading-7 text-slate-600">
              You are signed in as <strong>{session.role}</strong> for <strong>{dashboardData.organizationName}</strong>.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="/sign-out" className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100">
              Sign out
            </a>
            <span className="inline-flex items-center justify-center rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white">
              {dashboardData.userCount} users
            </span>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-[2rem] border border-slate-200/90 bg-white p-6 shadow-sm">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-600">Organization</p>
            <h2 className="mt-4 text-3xl font-semibold text-slate-950">{dashboardData.organizationName}</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Role-based views and mock enterprise access are active in this local dashboard experience.
            </p>
          </div>

          <div className="rounded-[2rem] border border-slate-200/90 bg-white p-6 shadow-sm">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-600">Candidate pipeline</p>
            <p className="mt-4 text-5xl font-semibold text-slate-950">{dashboardData.candidateCount}</p>
            <p className="mt-3 text-sm leading-7 text-slate-600">Candidates available for review, interview planning, and integrations.</p>
          </div>

          <div className="rounded-[2rem] border border-slate-200/90 bg-white p-6 shadow-sm">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-600">Permissions</p>
            <p className="mt-4 text-5xl font-semibold text-slate-950">{session.role}</p>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              {canManageUsers ? "Admin users can manage team access and candidate workflow." : "Viewer and recruiter access is scoped for secure collaboration."}
            </p>
          </div>
        </div>

        <section className="mt-10 grid gap-6 xl:grid-cols-[1.4fr_1fr]">
          <div className="rounded-[2rem] border border-slate-200/90 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-600">Candidate snapshot</p>
                <h2 className="mt-2 text-2xl font-semibold text-slate-950">Latest candidate activity</h2>
              </div>
            </div>

            <div className="space-y-4">
              {dashboardData.candidates.map((candidate) => (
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
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200/90 bg-white p-6 shadow-sm">
            <div className="mb-6">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-600">Team access</p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-950">User roster</h2>
            </div>
            <div className="space-y-4">
              {dashboardData.users.map((user) => (
                <div key={user.email} className="rounded-3xl border border-slate-200/90 bg-slate-50 p-5">
                  <p className="font-semibold text-slate-950">{user.name}</p>
                  <p className="mt-1 text-sm text-slate-600">{user.email}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-slate-500">{user.role}</p>
                </div>
              ))}
            </div>
            {canManageUsers ? (
              <div className="mt-6 rounded-3xl bg-slate-950 px-5 py-4 text-sm text-white">
                Admin view active: you can manage user roles, organization settings, and integration access.
              </div>
            ) : null}
          </div>
        </section>
      </div>
    </main>
  );
}
