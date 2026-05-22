import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/auth";

async function updateOrganization(formData: FormData) {
  "use server";

  const name = formData.get("name")?.toString() ?? "";
  const session = await requireSession();

  if (!name) {
    redirect("/dashboard/settings?error=missing");
  }

  await prisma.organization.update({
    where: { id: session.organizationId },
    data: { name },
  });

  redirect("/dashboard/settings?success=updated");
}

export default async function SettingsPage({
  searchParams,
}: {
  searchParams?: { error?: string; success?: string };
}) {
  const session = await requireSession();
  const organization = await prisma.organization.findUnique({
    where: { id: session.organizationId },
  });

  if (!organization) {
    redirect("/dashboard");
  }

  return (
    <div className="space-y-8">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-600">Organization settings</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-950">Settings</h1>
          </div>
          {searchParams?.success === "updated" ? (
            <div className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-800">
              Organization updated.
            </div>
          ) : null}
          {searchParams?.error === "missing" ? (
            <div className="rounded-full bg-rose-50 px-4 py-2 text-sm font-medium text-rose-900">
              Organization name is required.
            </div>
          ) : null}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-lg font-semibold text-slate-950">Organization profile</h2>
            <div className="mt-6 space-y-4 text-sm text-slate-600">
              <p>
                <span className="font-semibold text-slate-950">Name:</span> {organization.name}
              </p>
              <p>
                <span className="font-semibold text-slate-950">Slug:</span> {organization.slug}
              </p>
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-950">Update organization</h2>
            <form action={updateOrganization} className="mt-6 space-y-4">
              <label className="block text-sm font-medium text-slate-700">
                Organization name
                <input
                  name="name"
                  defaultValue={organization.name}
                  className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-slate-400"
                />
              </label>
              <button type="submit" className="inline-flex w-full items-center justify-center rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
                Save changes
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
