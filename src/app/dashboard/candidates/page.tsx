import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/auth";

async function createCandidate(formData: FormData) {
  "use server";

  const firstName = formData.get("firstName")?.toString() ?? "";
  const lastName = formData.get("lastName")?.toString() ?? "";
  const email = formData.get("email")?.toString() ?? "";
  const phone = formData.get("phone")?.toString() ?? "";
  const status = formData.get("status")?.toString() ?? "new";

  const session = await requireSession();

  if (!firstName || !lastName) {
    redirect("/dashboard/candidates?error=missing");
  }

  await prisma.candidate.create({
    data: {
      externalId: `cand-${Date.now()}-${firstName.toLowerCase()}-${lastName.toLowerCase()}`,
      firstName,
      lastName,
      email,
      phone,
      status,
      organizationId: session.organizationId,
    },
  });

  redirect("/dashboard/candidates?success=created");
}

async function updateCandidateStatus(formData: FormData) {
  "use server";

  const id = formData.get("id")?.toString();
  const status = formData.get("status")?.toString();

  if (!id || !status) {
    redirect("/dashboard/candidates?error=missing");
  }

  await prisma.candidate.update({
    where: { id },
    data: { status },
  });

  redirect("/dashboard/candidates?success=updated");
}

export default async function CandidatesPage({
  searchParams,
}: {
  searchParams?: { error?: string; success?: string };
}) {
  const session = await requireSession();
  const candidates = await prisma.candidate.findMany({
    where: { organizationId: session.organizationId },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div className="space-y-8">
      <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-600">Candidate pipeline</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-950">Candidates</h1>
          </div>
          {searchParams?.success === "created" ? (
            <div className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-800">
              Candidate added successfully.
            </div>
          ) : null}
          {searchParams?.success === "updated" ? (
            <div className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-800">
              Candidate status updated.
            </div>
          ) : null}
          {searchParams?.error === "missing" ? (
            <div className="rounded-full bg-rose-50 px-4 py-2 text-sm font-medium text-rose-900">
              First name and last name are required.
            </div>
          ) : null}
        </div>

        <div className="mt-8 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-lg font-semibold text-slate-950">Active candidates</h2>
            <div className="mt-6 space-y-4">
              {candidates.map((candidate) => (
                <div key={candidate.id} className="rounded-3xl border border-slate-200 bg-white p-5">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-semibold text-slate-950">{candidate.firstName} {candidate.lastName}</p>
                      <p className="mt-1 text-sm text-slate-600">{candidate.email || "No email"} · {candidate.phone || "No phone"}</p>
                    </div>
                    <form action={updateCandidateStatus} className="flex items-center gap-3">
                      <input type="hidden" name="id" value={candidate.id} />
                      <select name="status" defaultValue={candidate.status} className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-slate-400">
                        <option value="new">New</option>
                        <option value="in review">In review</option>
                        <option value="interview">Interview</option>
                        <option value="offer">Offer</option>
                        <option value="hired">Hired</option>
                      </select>
                      <button type="submit" className="rounded-full bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
                        Save
                      </button>
                    </form>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-950">Add candidate</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Add new candidates directly to the pipeline and track their progress with workflow statuses.
            </p>
            <form action={createCandidate} className="mt-6 space-y-4">
              <label className="block text-sm font-medium text-slate-700">
                First name
                <input name="firstName" className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-slate-400" required />
              </label>
              <label className="block text-sm font-medium text-slate-700">
                Last name
                <input name="lastName" className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-slate-400" required />
              </label>
              <label className="block text-sm font-medium text-slate-700">
                Email
                <input name="email" type="email" className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-slate-400" />
              </label>
              <label className="block text-sm font-medium text-slate-700">
                Phone
                <input name="phone" className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-slate-400" />
              </label>
              <label className="block text-sm font-medium text-slate-700">
                Status
                <select name="status" className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-slate-400">
                  <option value="new">New</option>
                  <option value="in review">In review</option>
                  <option value="interview">Interview</option>
                  <option value="offer">Offer</option>
                  <option value="hired">Hired</option>
                </select>
              </label>
              <button type="submit" className="inline-flex w-full items-center justify-center rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
                Add candidate
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
