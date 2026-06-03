import PageHeader from '../components/PageHeader';
import { useData } from '../context/DataContext';

function InfoRow({ label, value }) {
  if (!value) return null;
  return (
    <div className="border-b border-slate-100 py-4 last:border-0">
      <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</dt>
      <dd className="mt-1 text-sm text-slate-800">{value}</dd>
    </div>
  );
}

export default function Support() {
  const { supportInfo } = useData();

  return (
    <div>
      <PageHeader
        title="Support"
        description="Agency contact details and help information."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">{supportInfo.agencyName}</h3>
          <dl className="mt-2">
            <InfoRow label="Email" value={supportInfo.supportEmail} />
            <InfoRow label="Phone" value={supportInfo.supportPhone} />
            <InfoRow label="Business hours" value={supportInfo.businessHours} />
            <InfoRow label="Emergency" value={supportInfo.emergencyContact} />
          </dl>
        </div>

        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6">
          <h3 className="text-sm font-semibold text-emerald-900">How we can help</h3>
          <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-emerald-800">
            {supportInfo.helpText}
          </p>
        </div>
      </div>
    </div>
  );
}
