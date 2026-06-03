import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { calculateSettlement, formatCurrency } from '../lib/calculations';
import { btnPrimary, inputClass } from '../lib/formStyles';

export default function LotEntry() {
  const { clients, products, saleEvents, addLot } = useData();
  const { isAdmin } = useAuth();

  const vendors = clients.filter((c) => c.role === 'Vendor' || c.role === 'Both');
  const buyers = clients.filter((c) => c.role === 'Buyer' || c.role === 'Both');

  const [saleEventId, setSaleEventId] = useState(saleEvents[0]?.id ?? '');
  const [vendorId, setVendorId] = useState(vendors[0]?.id ?? '');
  const [buyerId, setBuyerId] = useState(buyers[0]?.id ?? '');
  const [productId, setProductId] = useState(products[0]?.id ?? '');
  const [rfid, setRfid] = useState('');
  const [weight, setWeight] = useState('');
  const [pricePerKg, setPricePerKg] = useState('');
  const [message, setMessage] = useState(null);

  const preview = useMemo(() => {
    const w = parseFloat(weight);
    const p = parseFloat(pricePerKg);
    if (Number.isNaN(w) || Number.isNaN(p) || w <= 0 || p <= 0) return null;
    return calculateSettlement(w, p);
  }, [weight, pricePerKg]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage(null);
    const w = parseFloat(weight);
    const p = parseFloat(pricePerKg);
    const tag = parseInt(rfid, 10);

    if (!saleEventId || !vendorId || !buyerId || !productId) {
      setMessage({ type: 'error', text: 'Please complete all dropdown selections.' });
      return;
    }
    if (Number.isNaN(tag) || Number.isNaN(w) || w <= 0 || Number.isNaN(p) || p <= 0) {
      setMessage({ type: 'error', text: 'Please enter valid RFID, weight, and price.' });
      return;
    }

    addLot({ saleEventId, vendorId, buyerId, productId, rfid: tag, weight: w, pricePerKg: p });
    setRfid('');
    setWeight('');
    setPricePerKg('');
    setMessage({
      type: 'success',
      text: 'Lot processed and saved with Unpaid status for buyer and vendor.',
    });
  };

  return (
    <div>
      <PageHeader
        title="Lot Entry Engine"
        description="Process a sale — settlement is calculated automatically on submit."
      />

      {isAdmin && (
        <p className="mb-6 text-sm text-slate-500">
          Bulk sales files can be uploaded in{' '}
          <Link to="/admin" className="font-medium text-emerald-600 hover:text-emerald-700">
            Admin → Sales files
          </Link>
          .
        </p>
      )}

      {message && (
        <div
          className={`mb-6 rounded-lg border px-4 py-3 text-sm ${
            message.type === 'success'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
              : 'border-red-200 bg-red-50 text-red-800'
          }`}
        >
          {message.text}
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-sm font-semibold text-slate-900">New lot</h3>
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-slate-700">Sale event</label>
                <select
                  className={inputClass}
                  value={saleEventId}
                  onChange={(e) => setSaleEventId(e.target.value)}
                  required
                >
                  <option value="">Select event…</option>
                  {saleEvents.map((ev) => (
                    <option key={ev.id} value={ev.id}>
                      {ev.name} ({ev.date})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Vendor</label>
                <select
                  className={inputClass}
                  value={vendorId}
                  onChange={(e) => setVendorId(e.target.value)}
                  required
                >
                  <option value="">Select vendor…</option>
                  {vendors.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Buyer</label>
                <select
                  className={inputClass}
                  value={buyerId}
                  onChange={(e) => setBuyerId(e.target.value)}
                  required
                >
                  <option value="">Select buyer…</option>
                  {buyers.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-slate-700">Product</label>
                <select
                  className={inputClass}
                  value={productId}
                  onChange={(e) => setProductId(e.target.value)}
                  required
                >
                  <option value="">Select product…</option>
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">RFID tag</label>
                <input
                  type="number"
                  className={inputClass}
                  value={rfid}
                  onChange={(e) => setRfid(e.target.value)}
                  placeholder="100234"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Weight (kg)</label>
                <input
                  type="number"
                  step="0.01"
                  className={inputClass}
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  placeholder="420"
                  required
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-slate-700">Price per kg ($)</label>
                <input
                  type="number"
                  step="0.01"
                  className={inputClass}
                  value={pricePerKg}
                  onChange={(e) => setPricePerKg(e.target.value)}
                  placeholder="4.85"
                  required
                />
              </div>
            </div>
            <button type="submit" className={btnPrimary}>
              Process lot
            </button>
          </form>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-sm font-semibold text-slate-900">Settlement preview</h3>
          {preview ? (
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between border-b border-slate-100 pb-2">
                <dt className="text-slate-500">Gross price (buyer owes)</dt>
                <dd className="font-semibold text-slate-900">{formatCurrency(preview.grossPrice)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Agency commission (5%)</dt>
                <dd>{formatCurrency(preview.agencyCommission)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Yard levy</dt>
                <dd>{formatCurrency(preview.yardLevy)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Total agency revenue</dt>
                <dd className="text-emerald-600">{formatCurrency(preview.totalAgencyRevenue)}</dd>
              </div>
              <div className="flex justify-between border-t border-slate-100 pt-2">
                <dt className="font-medium text-slate-700">Vendor net payout</dt>
                <dd className="font-semibold text-slate-900">
                  {formatCurrency(preview.vendorNetPayout)}
                </dd>
              </div>
            </dl>
          ) : (
            <p className="mt-4 text-sm text-slate-400">Enter weight and price to preview settlement.</p>
          )}
        </div>
      </div>
    </div>
  );
}
