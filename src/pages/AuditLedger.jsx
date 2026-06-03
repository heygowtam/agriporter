import EmptyState from '../components/EmptyState';
import PageHeader from '../components/PageHeader';
import { formatCurrency } from '../lib/calculations';
import { useData } from '../context/DataContext';

function StatusBadge({ label, status }) {
  const paid = status === 'Paid';
  return (
    <span
      className={`rounded-full px-2 py-0.5 text-xs font-medium ${
        paid ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
      }`}
    >
      {label}: {status}
    </span>
  );
}

export default function AuditLedger() {
  const { lots, lookup } = useData();
  const sorted = [...lots].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
  );

  return (
    <div>
      <PageHeader
        title="Audit Ledger"
        description="Complete record of every lot with debit, credit, and agency breakdown."
      />

      {sorted.length === 0 ? (
        <EmptyState message="No lots have been processed yet." />
      ) : (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold text-slate-600">RFID</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-600">Event</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-600">Vendor</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-600">Buyer</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-600">Product</th>
                  <th className="px-4 py-3 text-right font-semibold text-slate-600">Weight</th>
                  <th className="px-4 py-3 text-right font-semibold text-blue-600">
                    Debit (Buyer)
                  </th>
                  <th className="px-4 py-3 text-right font-semibold text-amber-600">
                    Credit (Vendor)
                  </th>
                  <th className="px-4 py-3 text-right font-semibold text-emerald-600">
                    Agency cut
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-600">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {sorted.map((lot) => {
                  const event = lookup.saleEventById[lot.saleEventId];
                  const vendor = lookup.clientById[lot.vendorId];
                  const buyer = lookup.clientById[lot.buyerId];
                  const product = lookup.productById[lot.productId];

                  return (
                    <tr key={lot.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3 font-mono text-slate-900">{lot.rfid}</td>
                      <td className="px-4 py-3 text-slate-600">{event?.name ?? '—'}</td>
                      <td className="px-4 py-3 text-slate-700">{vendor?.name ?? '—'}</td>
                      <td className="px-4 py-3 text-slate-700">{buyer?.name ?? '—'}</td>
                      <td className="px-4 py-3 text-slate-600">{product?.name ?? '—'}</td>
                      <td className="px-4 py-3 text-right text-slate-600">{lot.weight} kg</td>
                      <td className="px-4 py-3 text-right font-medium text-blue-700">
                        {formatCurrency(lot.grossPrice)}
                      </td>
                      <td className="px-4 py-3 text-right font-medium text-amber-700">
                        {formatCurrency(lot.vendorNetPayout)}
                      </td>
                      <td className="px-4 py-3 text-right font-medium text-emerald-700">
                        {formatCurrency(lot.totalAgencyRevenue)}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-col gap-1">
                          <StatusBadge label="Buyer" status={lot.buyerStatus} />
                          <StatusBadge label="Vendor" status={lot.vendorStatus} />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
