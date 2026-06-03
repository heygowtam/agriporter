import EmptyState from '../components/EmptyState';
import PageHeader from '../components/PageHeader';
import { formatCurrency } from '../lib/calculations';
import { getUnpaidCreditors, getUnpaidDebtors } from '../lib/selectors';
import { useData } from '../context/DataContext';

const payBtn =
  'rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-600';

function PaymentTable({ title, description, rows, amountKey, onPay, partyLabel }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-200 px-6 py-4">
        <h3 className="font-semibold text-slate-900">{title}</h3>
        <p className="mt-0.5 text-xs text-slate-500">{description}</p>
      </div>
      {rows.length === 0 ? (
        <div className="p-6">
          <EmptyState message={`No unpaid ${partyLabel.toLowerCase()}s.`} />
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-3 text-left font-semibold text-slate-600">RFID</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-600">{partyLabel}</th>
                <th className="px-4 py-3 text-right font-semibold text-slate-600">Amount</th>
                <th className="px-4 py-3 text-right font-semibold text-slate-600">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map(({ lot, client }) => (
                <tr key={lot.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-mono">{lot.rfid}</td>
                  <td className="px-4 py-3">{client?.name ?? 'Unknown'}</td>
                  <td className="px-4 py-3 text-right font-medium">
                    {formatCurrency(lot[amountKey])}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button type="button" className={payBtn} onClick={() => onPay(lot.id)}>
                      Mark as paid
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default function ClearingHouse() {
  const { lots, clients, markBuyerPaid, markVendorPaid } = useData();
  const debtors = getUnpaidDebtors({ lots, clients });
  const creditors = getUnpaidCreditors({ lots, clients });

  return (
    <div>
      <PageHeader
        title="Clearing House"
        description="Record payments from buyers and payouts to vendors."
      />

      <div className="space-y-8">
        <PaymentTable
          title="Unpaid debtors (buyers)"
          description="Buyers who still owe the gross sale amount."
          rows={debtors}
          amountKey="grossPrice"
          onPay={markBuyerPaid}
          partyLabel="Buyer"
        />
        <PaymentTable
          title="Unpaid creditors (vendors)"
          description="Vendors awaiting their net payout after agency fees."
          rows={creditors}
          amountKey="vendorNetPayout"
          onPay={markVendorPaid}
          partyLabel="Vendor"
        />
      </div>
    </div>
  );
}
