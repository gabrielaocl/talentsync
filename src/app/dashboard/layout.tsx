import Link from "next/link";
import type { ReactNode } from "react";
import { requireSession } from "@/lib/auth";

export default async function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await requireSession();

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 sm:px-8">
          <div>
            <Link href="/dashboard" className="text-lg font-semibold text-slate-950">
              TalentSync Dashboard
            </Link>
            <p className="text-sm text-slate-600">{session.organization}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-slate-700">
              {session.role}
            </span>
            <Link
              href="/dashboard"
              className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Overview
            </Link>
            <Link
              href="/dashboard/candidates"
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-slate-700 transition hover:bg-slate-50"
            >
              Candidates
            </Link>
            <Link
              href="/dashboard/users"
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-slate-700 transition hover:bg-slate-50"
            >
              Team
            </Link>
            <Link
              href="/dashboard/settings"
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-slate-700 transition hover:bg-slate-50"
            >
              Settings
            </Link>
            <Link
              href="/sign-out"
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-slate-700 transition hover:bg-slate-50"
            >
              Sign out
            </Link>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-6 py-10 sm:px-8">{children}</main>
    </div>
  );
}
