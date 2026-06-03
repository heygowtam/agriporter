import { useEffect, useState } from 'react';
import PageHeader from '../components/PageHeader';
import SalesFileUpload from '../components/SalesFileUpload';
import { CLIENT_ROLES } from '../lib/constants';
import {
  btnDanger,
  btnPrimary,
  btnSecondary,
  inputClass,
  textareaClass,
} from '../lib/formStyles';
import { useData } from '../context/DataContext';

const TABS = [
  { id: 'clients', label: 'Clients' },
  { id: 'products', label: 'Products' },
  { id: 'events', label: 'Sale events' },
  { id: 'support', label: 'Support info' },
  { id: 'sales', label: 'Sales files' },
];

const emptyClient = () => ({
  name: '',
  role: 'Vendor',
  email: '',
  phone: '',
  address: '',
  notes: '',
});

const emptyProduct = () => ({
  name: '',
  category: '',
  description: '',
});

export default function Admin() {
  const {
    clients,
    products,
    saleEvents,
    supportInfo,
    addClient,
    updateClient,
    deleteClient,
    addProduct,
    updateProduct,
    deleteProduct,
    addSaleEvent,
    updateSupportInfo,
  } = useData();

  const [tab, setTab] = useState('clients');
  const [clientForm, setClientForm] = useState(emptyClient);
  const [editingClientId, setEditingClientId] = useState(null);
  const [productForm, setProductForm] = useState(emptyProduct);
  const [editingProductId, setEditingProductId] = useState(null);
  const [eventName, setEventName] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventLocation, setEventLocation] = useState('');
  const [supportForm, setSupportForm] = useState(supportInfo);
  const [savedMsg, setSavedMsg] = useState('');

  useEffect(() => {
    setSupportForm(supportInfo);
  }, [supportInfo]);

  const flash = (text) => {
    setSavedMsg(text);
    setTimeout(() => setSavedMsg(''), 3000);
  };

  const startEditClient = (c) => {
    setEditingClientId(c.id);
    setClientForm({
      name: c.name,
      role: c.role,
      email: c.email ?? '',
      phone: c.phone ?? '',
      address: c.address ?? '',
      notes: c.notes ?? '',
    });
  };

  const resetClientForm = () => {
    setEditingClientId(null);
    setClientForm(emptyClient());
  };

  const handleClientSubmit = (e) => {
    e.preventDefault();
    if (!clientForm.name.trim()) return;
    const data = {
      name: clientForm.name.trim(),
      role: clientForm.role,
      email: clientForm.email.trim(),
      phone: clientForm.phone.trim(),
      address: clientForm.address.trim(),
      notes: clientForm.notes.trim(),
    };
    if (editingClientId) {
      updateClient(editingClientId, data);
      flash('Client updated.');
    } else {
      addClient(data);
      flash('Client added.');
    }
    resetClientForm();
  };

  const startEditProduct = (p) => {
    setEditingProductId(p.id);
    setProductForm({
      name: p.name,
      category: p.category ?? '',
      description: p.description ?? '',
    });
  };

  const resetProductForm = () => {
    setEditingProductId(null);
    setProductForm(emptyProduct());
  };

  const handleProductSubmit = (e) => {
    e.preventDefault();
    if (!productForm.name.trim()) return;
    const data = {
      name: productForm.name.trim(),
      category: productForm.category.trim(),
      description: productForm.description.trim(),
    };
    if (editingProductId) {
      updateProduct(editingProductId, data);
      flash('Product updated.');
    } else {
      addProduct(data);
      flash('Product added.');
    }
    resetProductForm();
  };

  const handleEventSubmit = (e) => {
    e.preventDefault();
    if (!eventName.trim() || !eventDate || !eventLocation.trim()) return;
    addSaleEvent(eventName.trim(), eventDate, eventLocation.trim());
    setEventName('');
    setEventDate('');
    setEventLocation('');
    flash('Sale event added.');
  };

  const handleSupportSubmit = (e) => {
    e.preventDefault();
    updateSupportInfo(supportForm);
    flash('Support information saved.');
  };

  return (
    <div>
      <PageHeader
        title="Administration"
        description="Manage master data, support details, and bulk sales file imports."
      />

      {savedMsg && (
        <div className="mb-6 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          {savedMsg}
        </div>
      )}

      <div className="mb-6 flex flex-wrap gap-2 border-b border-slate-200 pb-1">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`rounded-t-lg px-4 py-2 text-sm font-medium transition-colors ${
              tab === t.id
                ? 'border-b-2 border-emerald-500 text-emerald-700'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'clients' && (
        <div className="grid gap-8 lg:grid-cols-2">
          <form
            onSubmit={handleClientSubmit}
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <h3 className="text-sm font-semibold text-slate-900">
              {editingClientId ? 'Edit client' : 'Add client'}
            </h3>
            <div className="mt-4 space-y-3">
              <div>
                <label className="block text-sm font-medium text-slate-700">Name</label>
                <input
                  className={inputClass}
                  value={clientForm.name}
                  onChange={(e) => setClientForm({ ...clientForm, name: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Role</label>
                <select
                  className={inputClass}
                  value={clientForm.role}
                  onChange={(e) => setClientForm({ ...clientForm, role: e.target.value })}
                >
                  {CLIENT_ROLES.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-slate-700">Email</label>
                  <input
                    type="email"
                    className={inputClass}
                    value={clientForm.email}
                    onChange={(e) => setClientForm({ ...clientForm, email: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700">Phone</label>
                  <input
                    className={inputClass}
                    value={clientForm.phone}
                    onChange={(e) => setClientForm({ ...clientForm, phone: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Address</label>
                <input
                  className={inputClass}
                  value={clientForm.address}
                  onChange={(e) => setClientForm({ ...clientForm, address: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Notes</label>
                <textarea
                  className={textareaClass}
                  rows={3}
                  value={clientForm.notes}
                  onChange={(e) => setClientForm({ ...clientForm, notes: e.target.value })}
                />
              </div>
            </div>
            <div className="mt-4 flex gap-3">
              <button type="submit" className={btnPrimary}>
                {editingClientId ? 'Save changes' : 'Add client'}
              </button>
              {editingClientId && (
                <button type="button" className={btnSecondary} onClick={resetClientForm}>
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700">
              Registered clients ({clients.length})
            </div>
            <ul className="max-h-[32rem] divide-y divide-slate-100 overflow-y-auto">
              {clients.map((c) => (
                <li key={c.id} className="flex items-start justify-between gap-3 px-4 py-3">
                  <div className="min-w-0 text-sm">
                    <p className="font-medium text-slate-900">{c.name}</p>
                    <p className="text-xs text-slate-500">{c.role}</p>
                    {(c.email || c.phone) && (
                      <p className="mt-1 text-xs text-slate-400">
                        {[c.email, c.phone].filter(Boolean).join(' · ')}
                      </p>
                    )}
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <button
                      type="button"
                      className="text-xs font-medium text-emerald-600 hover:text-emerald-700"
                      onClick={() => startEditClient(c)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className={btnDanger}
                      onClick={() => {
                        if (window.confirm(`Delete ${c.name}?`)) deleteClient(c.id);
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {tab === 'products' && (
        <div className="grid gap-8 lg:grid-cols-2">
          <form
            onSubmit={handleProductSubmit}
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <h3 className="text-sm font-semibold text-slate-900">
              {editingProductId ? 'Edit product' : 'Add product'}
            </h3>
            <div className="mt-4 space-y-3">
              <div>
                <label className="block text-sm font-medium text-slate-700">Name</label>
                <input
                  className={inputClass}
                  value={productForm.name}
                  onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Category</label>
                <input
                  className={inputClass}
                  value={productForm.category}
                  onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                  placeholder="e.g. Cattle"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Description</label>
                <textarea
                  className={textareaClass}
                  rows={3}
                  value={productForm.description}
                  onChange={(e) =>
                    setProductForm({ ...productForm, description: e.target.value })
                  }
                />
              </div>
            </div>
            <div className="mt-4 flex gap-3">
              <button type="submit" className={btnPrimary}>
                {editingProductId ? 'Save changes' : 'Add product'}
              </button>
              {editingProductId && (
                <button type="button" className={btnSecondary} onClick={resetProductForm}>
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700">
              Products ({products.length})
            </div>
            <ul className="divide-y divide-slate-100">
              {products.map((p) => (
                <li key={p.id} className="flex items-start justify-between gap-3 px-4 py-3">
                  <div className="text-sm">
                    <p className="font-medium text-slate-900">{p.name}</p>
                    {p.category && <p className="text-xs text-slate-500">{p.category}</p>}
                    {p.description && (
                      <p className="mt-1 text-xs text-slate-400">{p.description}</p>
                    )}
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <button
                      type="button"
                      className="text-xs font-medium text-emerald-600"
                      onClick={() => startEditProduct(p)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className={btnDanger}
                      onClick={() => {
                        if (window.confirm(`Delete ${p.name}?`)) deleteProduct(p.id);
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {tab === 'events' && (
        <div className="grid gap-8 lg:grid-cols-2">
          <form
            onSubmit={handleEventSubmit}
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <h3 className="text-sm font-semibold text-slate-900">Add sale event</h3>
            <div className="mt-4 space-y-3">
              <div>
                <label className="block text-sm font-medium text-slate-700">Event name</label>
                <input
                  className={inputClass}
                  value={eventName}
                  onChange={(e) => setEventName(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Date</label>
                <input
                  type="date"
                  className={inputClass}
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Location</label>
                <input
                  className={inputClass}
                  value={eventLocation}
                  onChange={(e) => setEventLocation(e.target.value)}
                  required
                />
              </div>
            </div>
            <button type="submit" className={`${btnPrimary} mt-4`}>
              Add event
            </button>
          </form>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-700">Sale events</h3>
            <ul className="mt-4 space-y-3">
              {saleEvents.map((e) => (
                <li key={e.id} className="rounded-lg border border-slate-100 bg-slate-50 px-4 py-3">
                  <p className="font-medium text-slate-900">{e.name}</p>
                  <p className="text-sm text-slate-500">
                    {e.date} · {e.location}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {tab === 'support' && (
        <form
          onSubmit={handleSupportSubmit}
          className="max-w-2xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <h3 className="text-sm font-semibold text-slate-900">Support & agency information</h3>
          <p className="mt-1 text-xs text-slate-500">Visible to all staff on the Support page.</p>
          <div className="mt-4 space-y-3">
            <div>
              <label className="block text-sm font-medium text-slate-700">Agency name</label>
              <input
                className={inputClass}
                value={supportForm.agencyName}
                onChange={(e) => setSupportForm({ ...supportForm, agencyName: e.target.value })}
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-slate-700">Support email</label>
                <input
                  type="email"
                  className={inputClass}
                  value={supportForm.supportEmail}
                  onChange={(e) => setSupportForm({ ...supportForm, supportEmail: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Support phone</label>
                <input
                  className={inputClass}
                  value={supportForm.supportPhone}
                  onChange={(e) => setSupportForm({ ...supportForm, supportPhone: e.target.value })}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Business hours</label>
              <input
                className={inputClass}
                value={supportForm.businessHours}
                onChange={(e) => setSupportForm({ ...supportForm, businessHours: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Emergency contact</label>
              <input
                className={inputClass}
                value={supportForm.emergencyContact}
                onChange={(e) =>
                  setSupportForm({ ...supportForm, emergencyContact: e.target.value })
                }
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Help text</label>
              <textarea
                className={textareaClass}
                rows={5}
                value={supportForm.helpText}
                onChange={(e) => setSupportForm({ ...supportForm, helpText: e.target.value })}
              />
            </div>
          </div>
          <button type="submit" className={`${btnPrimary} mt-4`}>
            Save support information
          </button>
        </form>
      )}

      {tab === 'sales' && <SalesFileUpload />}
    </div>
  );
}
