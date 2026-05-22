import { redirect } from "next/navigation";
import { authenticateUser, getActiveSession, setSessionCookie } from "@/lib/auth";

async function login(formData: FormData) {
  "use server";

  const email = formData.get("email")?.toString().trim() ?? "";
  const password = formData.get("password")?.toString() ?? "";
  const session = await authenticateUser(email, password);

  if (!session) {
    redirect("/sign-in?error=invalid");
  }

  await setSessionCookie(session);
  redirect("/dashboard");
}

export default async function SignInPage({
  searchParams,
}: {
  searchParams?: { error?: string };
}) {
  const session = await getActiveSession();
  if (session) redirect("/dashboard");

  const errorMessage =
    searchParams?.error === "invalid"
      ? "Email or password is incorrect."
      : undefined;

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12 text-slate-950 sm:px-10">
      <div className="mx-auto max-w-4xl rounded-[2rem] border border-slate-200/90 bg-white p-10 shadow-xl shadow-slate-200/60">
        <div className="mb-8 space-y-3 text-center">
          <p className="text-sm uppercase tracking-[0.28em] text-slate-600">TalentSync</p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Sign in to TalentSync</h1>
          <p className="mx-auto max-w-2xl text-base leading-8 text-slate-600">
            Use your enterprise account to access the dashboard, team management, and candidate workflow tools.
          </p>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8 shadow-sm">
          {errorMessage ? (
            <div className="mb-6 rounded-3xl border border-rose-200 bg-rose-50 px-5 py-4 text-sm text-rose-900">
              {errorMessage}
            </div>
          ) : null}

          <form action={login} className="space-y-5">
            <label className="block text-sm font-medium text-slate-700">
              Email
              <input
                name="email"
                type="email"
                placeholder="hello@talentsync.com"
                className="mt-3 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-950 outline-none focus:border-slate-400"
                required
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Password
              <input
                name="password"
                type="password"
                placeholder="Enter your password"
                className="mt-3 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-950 outline-none focus:border-slate-400"
                required
              />
            </label>
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Sign in
            </button>
          </form>
        </div>

        <div className="mt-10 rounded-3xl border border-slate-200/90 bg-white p-6 text-sm leading-7 text-slate-700 shadow-sm">
          <p className="font-semibold text-slate-950">Demo credentials</p>
          <ul className="mt-3 space-y-2 text-slate-600">
            <li>Admin: avery@talentsync.com / Admin123!</li>
            <li>Recruiter: jordan@talentsync.com / Recruiter123!</li>
            <li>Viewer: sam@talentsync.com / Viewer123!</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
