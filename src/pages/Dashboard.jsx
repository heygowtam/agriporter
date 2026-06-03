import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import { formatCurrency } from '../lib/calculations';
import { getDashboardMetrics, getSalesByProduct } from '../lib/selectors';
import { useData } from '../context/DataContext';

export default function Dashboard() {
  const { lots, products } = useData();
  const metrics = getDashboardMetrics({ lots });
  const salesByProduct = getSalesByProduct({ lots, products }).filter((p) => p.lotCount > 0);

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Settlement overview across buyers, vendors, and agency revenue."
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          title="Buyer Debtors"
          value={metrics.buyerDebt}
          subtitle="Total owed by buyers"
          accent="blue"
        />
        <StatCard
          title="Vendor Creditors"
          value={metrics.vendorCredit}
          subtitle="Total owed to vendors"
          accent="amber"
        />
        <StatCard
          title="Agency Revenue"
          value={metrics.agencyRevenue}
          subtitle="Commission + yard levy"
          accent="emerald"
        />
      </div>

      <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-sm font-semibold text-slate-900">Sales volume by product</h3>
        <p className="mt-1 text-xs text-slate-500">Total weight (kg) sold per product category</p>
        {salesByProduct.length === 0 ? (
          <p className="mt-8 text-center text-sm text-slate-400">No sales data yet.</p>
        ) : (
          <div className="mt-6 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesByProduct} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 12, fill: '#64748b' }}
                  axisLine={{ stroke: '#e2e8f0' }}
                />
                <YAxis
                  tick={{ fontSize: 12, fill: '#64748b' }}
                  axisLine={{ stroke: '#e2e8f0' }}
                  label={{
                    value: 'kg',
                    angle: -90,
                    position: 'insideLeft',
                    fill: '#94a3b8',
                    fontSize: 11,
                  }}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: '8px',
                    border: '1px solid #e2e8f0',
                    fontSize: '13px',
                  }}
                  formatter={(value, name) => {
                    if (name === 'volume') return [`${value} kg`, 'Weight'];
                    return [formatCurrency(value), 'Gross'];
                  }}
                />
                <Bar dataKey="volume" fill="#10b981" radius={[6, 6, 0, 0]} name="volume" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
}
