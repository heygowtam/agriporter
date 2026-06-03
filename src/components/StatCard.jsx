import { formatCurrency } from '../lib/calculations';

export default function StatCard({ title, value, subtitle, accent = 'emerald' }) {
  const accentClasses = {
    emerald: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    blue: 'border-blue-200 bg-blue-50 text-blue-700',
    amber: 'border-amber-200 bg-amber-50 text-amber-700',
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-sm font-medium text-slate-500">{title}</p>
      <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
        {formatCurrency(value)}
      </p>
      {subtitle && (
        <p
          className={`mt-3 inline-block rounded-full border px-2.5 py-0.5 text-xs font-medium ${accentClasses[accent]}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
