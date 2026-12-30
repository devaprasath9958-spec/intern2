import React, { useState, useEffect, useMemo } from 'react';
import { Plus, X } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import StatCard from '../../components/common/StatCard';
import ContentCard from '../../components/common/ContentCard';
import StatusBadge from '../../components/common/StatusBadge';
import DataTable from '../../components/common/DataTable';

const STORAGE_KEY = 'codespark_expenses_v1';

const INITIAL_EXPENSES = [
  { id: 'EXP-201', title: 'Fresh Vegetables & Dairy Supply', category: 'Food', amount: 12450, date: '2026-12-29', status: 'Approved' },
  { id: 'EXP-202', title: 'Cooking Gas & Kitchen Fuel', category: 'Food', amount: 5250, date: '2026-12-28', status: 'Approved' },
  { id: 'EXP-203', title: 'Hostel Electricity Bill (Block A & B)', category: 'Utilities', amount: 18400, date: '2026-12-27', status: 'Approved' },
  { id: 'EXP-204', title: 'Plumbing & Water Pump Repair', category: 'Maintenance', amount: 3800, date: '2026-12-26', status: 'Pending' },
  { id: 'EXP-205', title: 'Grains, Rice & Pulses Stock', category: 'Food', amount: 10650, date: '2026-12-25', status: 'Approved' },
];

export default function ExpenseManagement({ onNotify }) {
  const [expenses, setExpenses] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : INITIAL_EXPENSES;
    } catch {
      return INITIAL_EXPENSES;
    }
  });
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ title: '', category: 'Food', amount: '', date: '2026-12-29' });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
    } catch {
      // ignore
    }
  }, [expenses]);

  const totalAmount = useMemo(() => expenses.reduce((s, e) => s + Number(e.amount), 0), [expenses]);
  const foodAmount = useMemo(
    () => expenses.filter((e) => e.category === 'Food').reduce((s, e) => s + Number(e.amount), 0),
    [expenses]
  );

  const chartData = useMemo(() => {
    const groups = { Food: 0, Utilities: 0, Maintenance: 0, Other: 0 };
    expenses.forEach((e) => {
      groups[e.category] = (groups[e.category] || 0) + Number(e.amount);
    });
    return Object.entries(groups).map(([name, amount]) => ({ name, amount }));
  }, [expenses]);

  const filtered = categoryFilter === 'ALL' ? expenses : expenses.filter((e) => e.category === categoryFilter);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.amount) return;
    setExpenses((prev) => [
      { id: `EXP-${201 + prev.length}`, ...form, amount: Number(form.amount), status: 'Approved' },
      ...prev,
    ]);
    setModalOpen(false);
    setForm({ title: '', category: 'Food', amount: '', date: '2026-12-29' });
    onNotify?.('Expense recorded successfully.');
  };

  const columns = [
    { key: 'id', label: 'ID', render: (r) => <span className="fw-semibold text-dark">{r.id}</span> },
    { key: 'title', label: 'Description', render: (r) => <span className="fw-medium text-dark">{r.title}</span> },
    { key: 'category', label: 'Category', render: (r) => <StatusBadge label={r.category} variant="brand" /> },
    { key: 'date', label: 'Date', cellClassName: 'ta-tabular text-muted' },
    { key: 'amount', label: 'Amount', cellClassName: 'ta-tabular fw-semibold text-dark', render: (r) => `₹${Number(r.amount).toLocaleString('en-IN')}` },
    {
      key: 'status',
      label: 'Status',
      render: (r) => <StatusBadge label={r.status} variant={r.status === 'Approved' ? 'success' : 'warning'} />,
    },
  ];

  return (
    <div className="d-flex flex-column gap-4">
      <div className="row g-3">
        <div className="col-6 col-md-3">
          <StatCard label="Total Expenses" value={`₹${totalAmount.toLocaleString('en-IN')}`} unit="this month" dotColor="#1662e8" />
        </div>
        <div className="col-6 col-md-3">
          <StatCard label="Food & Mess" value={`₹${foodAmount.toLocaleString('en-IN')}`} unit="synced" dotColor="#16a34a" />
        </div>
        <div className="col-6 col-md-3">
          <StatCard label="Entries" value={expenses.length} unit="records" dotColor="#f59e0b" />
        </div>
        <div className="col-6 col-md-3">
          <StatCard label="Pending Approval" value={expenses.filter((e) => e.status === 'Pending').length} unit="items" dotColor="#dc2626" />
        </div>
      </div>

      <ContentCard title="Expense Breakdown by Category" subtitle="Monthly spending across hostel operations.">
        <div style={{ width: '100%', height: '240px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 16, left: 0, bottom: 4 }}>
              <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#F2F4F7" />
              <XAxis dataKey="name" tick={{ fill: '#667085', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#667085', fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${v}`} />
              <Tooltip
                contentStyle={{ backgroundColor: '#101828', border: 'none', color: '#fff', fontSize: '12px' }}
                itemStyle={{ color: '#fff' }}
                formatter={(v) => [`₹${Number(v).toLocaleString('en-IN')}`, 'Amount']}
              />
              <Bar dataKey="amount" fill="#1662e8" radius={[6, 6, 0, 0]} barSize={36} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </ContentCard>

      <ContentCard
        title="Expense Records"
        subtitle="Track all hostel purchases including Food Management provisions."
        actions={
          <div className="d-flex flex-wrap gap-2">
            <select className="form-select form-select-sm" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
              <option value="ALL">All Categories</option>
              <option value="Food">Food</option>
              <option value="Utilities">Utilities</option>
              <option value="Maintenance">Maintenance</option>
              <option value="Other">Other</option>
            </select>
            <button type="button" className="btn btn-sm btn-ta-primary text-nowrap d-inline-flex align-items-center gap-1" onClick={() => setModalOpen(true)}>
              <Plus size={14} /> Add Expense
            </button>
          </div>
        }
      >
        <DataTable
          columns={columns}
          rows={filtered}
          renderMobileCard={(row) => (
            <div className="p-3 rounded-3 border bg-white d-flex flex-column gap-2">
              <div className="d-flex align-items-start justify-content-between gap-2">
                <div>
                  <div className="fw-semibold text-dark">{row.title}</div>
                  <div className="text-muted" style={{ fontSize: '0.75rem' }}>
                    {row.category} &bull; {row.date}
                  </div>
                </div>
                <StatusBadge label={row.status} variant={row.status === 'Approved' ? 'success' : 'warning'} />
              </div>
              <div className="d-flex justify-content-between align-items-center pt-1 border-top">
                <span className="text-muted small">{row.vendor}</span>
                <span className="fw-bold text-dark ta-tabular">₹{Number(row.amount).toLocaleString('en-IN')}</span>
              </div>
            </div>
          )}
        />
      </ContentCard>

      {modalOpen && (
        <div className="ta-modal-backdrop" onClick={() => setModalOpen(false)}>
          <div className="ta-modal-dialog" style={{ maxWidth: '460px' }} onClick={(e) => e.stopPropagation()}>
            <div className="d-flex align-items-center justify-content-between border-bottom px-4 py-3">
              <h3 className="h6 fw-semibold mb-0">Record Hostel Expense</h3>
              <button type="button" className="btn btn-sm btn-light" onClick={() => setModalOpen(false)}><X size={16} /></button>
            </div>
            <form onSubmit={handleAdd} className="p-4 d-flex flex-column gap-3">
              <div>
                <label className="form-label small fw-medium">Expense Title</label>
                <input className="form-control form-control-sm" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
              </div>
              <div className="row g-2">
                <div className="col-6">
                  <label className="form-label small fw-medium">Category</label>
                  <select className="form-select form-select-sm" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                    <option value="Food">Food</option>
                    <option value="Utilities">Utilities</option>
                    <option value="Maintenance">Maintenance</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="col-6">
                  <label className="form-label small fw-medium">Amount (₹)</label>
                  <input type="number" className="form-control form-control-sm" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} required />
                </div>
              </div>
              <div>
                <label className="form-label small fw-medium">Date</label>
                <input type="date" className="form-control form-control-sm" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
              </div>
              <div className="d-flex justify-content-end gap-2 mt-2">
                <button type="button" className="btn btn-sm btn-ta-outline" onClick={() => setModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-sm btn-ta-primary">Save Expense</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
