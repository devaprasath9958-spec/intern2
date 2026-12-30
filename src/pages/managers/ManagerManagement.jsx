import React, { useState, useEffect } from 'react';
import { Plus, X } from 'lucide-react';
import StatCard from '../../components/common/StatCard';
import ContentCard from '../../components/common/ContentCard';
import StatusBadge from '../../components/common/StatusBadge';
import DataTable from '../../components/common/DataTable';

const STORAGE_KEY = 'codespark_managers_v1';

const INITIAL_MANAGERS = [
  { id: 'MGR-01', name: 'Arjun Mehta', role: 'Mess & Food Manager', block: 'Block A & B', phone: '9876511001', status: 'Active' },
  { id: 'MGR-02', name: 'Ramesh Kulkarni', role: 'Hostel Warden', block: 'Block A', phone: '9876511002', status: 'Active' },
  { id: 'MGR-03', name: 'Divya Krishnan', role: 'Hostel Warden', block: 'Block B', phone: '9876511003', status: 'Active' },
  { id: 'MGR-04', name: 'Suresh Babu', role: 'Maintenance Supervisor', block: 'All Blocks', phone: '9876511004', status: 'Inactive' },
];

export default function ManagerManagement({ onNotify }) {
  const [managers, setManagers] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : INITIAL_MANAGERS;
    } catch {
      return INITIAL_MANAGERS;
    }
  });
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ name: '', role: 'Hostel Warden', block: 'Block A', phone: '' });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(managers));
    } catch {
      // ignore
    }
  }, [managers]);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    setManagers((prev) => [
      { id: `MGR-0${prev.length + 1}`, ...form, status: 'Active' },
      ...prev,
    ]);
    setModalOpen(false);
    setForm({ name: '', role: 'Hostel Warden', block: 'Block A', phone: '' });
    onNotify?.(`Added manager ${form.name}.`);
  };

  const toggleStatus = (id) => {
    setManagers((prev) =>
      prev.map((m) => (m.id === id ? { ...m, status: m.status === 'Active' ? 'Inactive' : 'Active' } : m))
    );
  };

  const columns = [
    { key: 'id', label: 'ID', render: (r) => <span className="fw-semibold text-dark">{r.id}</span> },
    { key: 'name', label: 'Name', render: (r) => <span className="fw-medium text-dark">{r.name}</span> },
    { key: 'role', label: 'Assigned Role' },
    { key: 'block', label: 'Assigned Block' },
    { key: 'phone', label: 'Phone', cellClassName: 'ta-tabular text-muted' },
    {
      key: 'status',
      label: 'Status',
      render: (r) => <StatusBadge label={r.status} variant={r.status === 'Active' ? 'success' : 'neutral'} />,
    },
    {
      key: 'actions',
      label: 'Action',
      headerClassName: 'text-end',
      cellClassName: 'text-end',
      render: (r) => (
        <button type="button" className="btn btn-sm btn-ta-outline" onClick={() => toggleStatus(r.id)}>
          {r.status === 'Active' ? 'Deactivate' : 'Activate'}
        </button>
      ),
    },
  ];

  return (
    <div className="d-flex flex-column gap-4">
      <div className="row g-3">
        <div className="col-6 col-md-3">
          <StatCard label="Total Managers" value={managers.length} unit="staff" dotColor="#1662e8" />
        </div>
        <div className="col-6 col-md-3">
          <StatCard label="Active Staff" value={managers.filter((m) => m.status === 'Active').length} unit="on duty" dotColor="#16a34a" />
        </div>
        <div className="col-6 col-md-3">
          <StatCard label="Blocks Covered" value={3} unit="A, B, C" dotColor="#f59e0b" />
        </div>
        <div className="col-6 col-md-3">
          <StatCard label="Departments" value={3} unit="Mess, Rooms, Ops" dotColor="#1662e8" />
        </div>
      </div>

      <ContentCard
        title="Manager & Warden Directory"
        subtitle="Assign hostel blocks and operational responsibilities."
        actions={
          <button type="button" className="btn btn-sm btn-ta-primary d-inline-flex align-items-center gap-1" onClick={() => setModalOpen(true)}>
            <Plus size={14} /> Add Manager
          </button>
        }
      >
        <DataTable
          columns={columns}
          rows={managers}
          renderMobileCard={(row) => (
            <div className="p-3 rounded-3 border bg-white d-flex flex-column gap-2">
              <div className="d-flex align-items-start justify-content-between gap-2">
                <div>
                  <div className="fw-semibold text-dark">{row.name}</div>
                  <div className="text-muted" style={{ fontSize: '0.75rem' }}>
                    {row.id} &bull; {row.role}
                  </div>
                </div>
                <StatusBadge label={row.status} variant={row.status === 'Active' ? 'success' : 'neutral'} />
              </div>
              <div className="d-flex flex-wrap justify-content-between gap-2 small text-muted pt-1 border-top">
                <span>{row.block}</span>
                <span className="ta-tabular">{row.phone}</span>
              </div>
            </div>
          )}
        />
      </ContentCard>

      {modalOpen && (
        <div className="ta-modal-backdrop" onClick={() => setModalOpen(false)}>
          <div className="ta-modal-dialog" style={{ maxWidth: '460px' }} onClick={(e) => e.stopPropagation()}>
            <div className="d-flex align-items-center justify-content-between border-bottom px-4 py-3">
              <h3 className="h6 fw-semibold mb-0">Add Manager / Warden</h3>
              <button type="button" className="btn btn-sm btn-light" onClick={() => setModalOpen(false)}><X size={16} /></button>
            </div>
            <form onSubmit={handleAdd} className="p-4 d-flex flex-column gap-3">
              <div>
                <label className="form-label small fw-medium">Full Name</label>
                <input className="form-control form-control-sm" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div>
                <label className="form-label small fw-medium">Role</label>
                <input className="form-control form-control-sm" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} />
              </div>
              <div>
                <label className="form-label small fw-medium">Assigned Block</label>
                <select className="form-select form-select-sm" value={form.block} onChange={(e) => setForm({ ...form, block: e.target.value })}>
                  <option value="Block A">Block A</option>
                  <option value="Block B">Block B</option>
                  <option value="Block C">Block C</option>
                  <option value="All Blocks">All Blocks</option>
                </select>
              </div>
              <div>
                <label className="form-label small fw-medium">Phone</label>
                <input className="form-control form-control-sm" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              </div>
              <div className="d-flex justify-content-end gap-2 mt-2">
                <button type="button" className="btn btn-sm btn-ta-outline" onClick={() => setModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-sm btn-ta-primary">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
