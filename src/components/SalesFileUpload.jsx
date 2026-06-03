import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { downloadCsvTemplate, parseLotsCsv } from '../lib/csvImport';
import { btnPrimary, btnSecondary, inputClass } from '../lib/formStyles';

export default function SalesFileUpload() {
  const { clients, products, saleEvents, addLotsBatch, salesUploads, lookup } = useData();
  const { user } = useAuth();

  const [saleEventId, setSaleEventId] = useState(saleEvents[0]?.id ?? '');
  const [message, setMessage] = useState(null);

  const handleCsv = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setMessage(null);

    if (!saleEventId) {
      setMessage({ type: 'error', text: 'Select a sale event before uploading.' });
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const rows = parseLotsCsv(reader.result, { clients, products, saleEventId });
        const count = addLotsBatch(rows, {
          fileName: file.name,
          saleEventId,
          uploadedBy: user?.username ?? 'admin',
        });
        setMessage({
          type: 'success',
          text: `Imported ${count} lot(s) from "${file.name}".`,
        });
      } catch (err) {
        setMessage({ type: 'error', text: err.message });
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-sm font-semibold text-slate-900">Upload sales file (CSV)</h3>
        <p className="mt-1 text-xs text-slate-500">
          Required columns: RFID, Vendor, Buyer, Product, Weight, Price. Names must match registry
          entries.
        </p>

        {message && (
          <div
            className={`mt-4 rounded-lg border px-4 py-3 text-sm ${
              message.type === 'success'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                : 'border-red-200 bg-red-50 text-red-800 whitespace-pre-wrap'
            }`}
          >
            {message.text}
          </div>
        )}

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-slate-700">Sale event</label>
            <select
              className={inputClass}
              value={saleEventId}
              onChange={(e) => setSaleEventId(e.target.value)}
            >
              {saleEvents.map((ev) => (
                <option key={ev.id} value={ev.id}>
                  {ev.name} ({ev.date})
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-wrap items-end gap-3">
            <label className={`${btnPrimary} cursor-pointer`}>
              Choose CSV file
              <input type="file" accept=".csv,text/csv" className="hidden" onChange={handleCsv} />
            </label>
            <button type="button" className={btnSecondary} onClick={downloadCsvTemplate}>
              Download template
            </button>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-6 py-4">
          <h3 className="text-sm font-semibold text-slate-900">Upload history</h3>
        </div>
        {salesUploads.length === 0 ? (
          <p className="px-6 py-8 text-center text-sm text-slate-400">No sales files uploaded yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold text-slate-600">File</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-600">Event</th>
                  <th className="px-4 py-3 text-right font-semibold text-slate-600">Lots</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-600">Uploaded</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-600">By</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {salesUploads.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-medium text-slate-800">{u.fileName}</td>
                    <td className="px-4 py-3 text-slate-600">
                      {lookup.saleEventById[u.saleEventId]?.name ?? '—'}
                    </td>
                    <td className="px-4 py-3 text-right">{u.rowCount}</td>
                    <td className="px-4 py-3 text-slate-600">
                      {new Date(u.uploadedAt).toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-slate-600">{u.uploadedBy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
