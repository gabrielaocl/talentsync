import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/password";
import { requireAdmin } from "@/lib/auth";

async function createUser(formData: FormData) {
  "use server";

  const name = formData.get("name")?.toString() ?? "";
  const email = formData.get("email")?.toString() ?? "";
  const role = (formData.get("role") as "ADMIN" | "RECRUITER" | "VIEWER") ?? "RECRUITER";
  const password = formData.get("password")?.toString() ?? "";

  const session = await requireAdmin();

  if (!email || !password) {
    redirect("/dashboard/users?error=missing");
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    redirect("/dashboard/users?error=exists");
  }

  await prisma.user.create({
    data: {
      email,
      name,
      role,
      passwordHash: hashPassword(password),
      organizationId: session.organizationId,
    },
  });

  redirect("/dashboard/users?success=created");
}

export default async function UsersPage({
  searchParams,
}: {
  searchParams?: { error?: string; success?: string };
}) {
  const session = await requireAdmin();
  const users = await prisma.user.findMany({
    where: { organizationId: session.organizationId },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-8">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-600">Team management</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-950">Users</h1>
          </div>
          {searchParams?.success === "created" ? (
            <div className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-800">
              User created successfully.
            </div>
          ) : null}
          {searchParams?.error === "exists" ? (
            <div className="rounded-full bg-amber-50 px-4 py-2 text-sm font-medium text-amber-900">
              That email already exists.
            </div>
          ) : null}
          {searchParams?.error === "missing" ? (
            <div className="rounded-full bg-rose-50 px-4 py-2 text-sm font-medium text-rose-900">
              Email and password are required.
            </div>
          ) : null}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-lg font-semibold text-slate-950">Active users</h2>
            <div className="mt-6 space-y-4">
              {users.map((user) => (
                <div key={user.email} className="rounded-3xl border border-slate-200 bg-white p-5">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-semibold text-slate-950">{user.name ?? user.email}</p>
                      <p className="mt-1 text-sm text-slate-600">{user.email}</p>
                    </div>
                    <span className="rounded-full bg-slate-950 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white">
                      {user.role}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-950">Invite a teammate</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Create a new user account for your organization with role-based access.
            </p>
            <form action={createUser} className="mt-6 space-y-4">
              <label className="block text-sm font-medium text-slate-700">
                Name
                <input name="name" className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-slate-400" />
              </label>
              <label className="block text-sm font-medium text-slate-700">
                Email
                <input name="email" type="email" className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-slate-400" required />
              </label>
              <label className="block text-sm font-medium text-slate-700">
                Password
                <input name="password" type="password" className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-slate-400" required />
              </label>
              <label className="block text-sm font-medium text-slate-700">
                Role
                <select name="role" className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-slate-400">
                  <option value="ADMIN">Admin</option>
                  <option value="RECRUITER">Recruiter</option>
                  <option value="VIEWER">Viewer</option>
                </select>
              </label>
              <button type="submit" className="inline-flex w-full items-center justify-center rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
                Create user
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
