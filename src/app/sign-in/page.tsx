import { redirect } from "next/navigation";
import { createMockSession, getActiveSession, setSessionCookie, UserRole } from "@/lib/auth";

async function login(formData: FormData) {
  "use server";

  const role = (formData.get("role") as UserRole) ?? "RECRUITER";
  const session = createMockSession(role);
  setSessionCookie(session);
  redirect("/dashboard");
}

export default function SignInPage() {
  const session = getActiveSession();
  if (session) redirect("/dashboard");

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12 text-slate-950 sm:px-10">
      <div className="mx-auto max-w-4xl rounded-[2rem] border border-slate-200/90 bg-white p-10 shadow-xl shadow-slate-200/60">
        <div className="mb-8 space-y-3 text-center">
          <p className="text-sm uppercase tracking-[0.28em] text-slate-600">TalentSync</p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Sign in to TalentSync</h1>
          <p className="mx-auto max-w-2xl text-base leading-8 text-slate-600">
            Choose a mock access profile to explore Phase 2 user and role-based admin flows.
          </p>
        </div>

        <div className="grid gap-6 rounded-[2rem] border border-slate-200/80 bg-slate-50 p-6 sm:grid-cols-3">
          {[
            { role: "ADMIN", label: "Enterprise Admin", description: "Full product access, user management, and candidate previews." },
            { role: "RECRUITER", label: "Recruiter", description: "Pipeline and candidate workflow visibility with recruiter permissions." },
            { role: "VIEWER", label: "Viewer", description: "Read-only access for stakeholders and integration reviews." },
          ].map((option) => (
            <form key={option.role} action={login} className="rounded-[1.75rem] border border-slate-200 bg-white p-6 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
              <input type="hidden" name="role" value={option.role} />
              <p className="text-xs uppercase tracking-[0.28em] text-slate-500">{option.role}</p>
              <h2 className="mt-4 text-xl font-semibold text-slate-950">{option.label}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{option.description}</p>
              <button type="submit" className="mt-6 inline-flex items-center justify-center rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
                Sign in as {option.role}
              </button>
            </form>
          ))}
        </div>

        <div className="mt-10 rounded-3xl border border-slate-200/90 bg-white p-6 text-sm leading-7 text-slate-700 shadow-sm">
          <p className="font-semibold text-slate-950">Mock SSO support</p>
          <p className="mt-3">
            TalentSync Phase 2 includes a lightweight sign-in experience that simulates enterprise SSO access patterns while keeping the app easy to run locally.
          </p>
        </div>
      </div>
    </main>
  );
}
