import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-16 text-slate-950 sm:px-10">
      <div className="mx-auto max-w-3xl rounded-[2rem] border border-slate-200/90 bg-white p-12 text-center shadow-sm">
        <p className="text-sm uppercase tracking-[0.28em] text-slate-600">Page not found</p>
        <h1 className="mt-4 text-5xl font-semibold tracking-tight text-slate-950">404</h1>
        <p className="mt-4 text-base leading-8 text-slate-600">
          The page you are looking for doesn’t exist. Use the button below to return to the TalentSync landing page.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}
