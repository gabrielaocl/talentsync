interface FeatureCardProps {
  title: string;
  description: string;
  accent: string;
}

export function FeatureCard({ title, description, accent }: FeatureCardProps) {
  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-slate-300/90 hover:shadow-md">
      <div className="inline-flex items-center justify-center rounded-full bg-slate-950 px-4 py-2 text-xs font-semibold uppercase tracking-[0.23em] text-white shadow-sm">
        {accent}
      </div>
      <h3 className="mt-6 text-xl font-semibold text-slate-950">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
    </div>
  );
}
