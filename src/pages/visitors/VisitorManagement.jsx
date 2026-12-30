import React, { useState, useEffect, useMemo } from 'react';
import { Plus, Search, X } from 'lucide-react';
import StatCard from '../../components/common/StatCard';
import ContentCard from '../../components/common/ContentCard';
import StatusBadge from '../../components/common/StatusBadge';
import DataTable from '../../components/common/DataTable';

const STORAGE_KEY = 'codespark_visitors_v1';

const INITIAL_VISITORS = [
  { id: 'VIS-101', name: 'Suresh Verma', relation: 'Parent', student: 'Rahul Verma (A-104)', checkIn: '10:30 AM', checkOut: '-', status: 'Checked In' },
  { id: 'VIS-102', name: 'Meena Reddy', relation: 'Parent', student: 'Karthik Reddy (A-204)', checkIn: '09:15 AM', checkOut: '11:00 AM', status: 'Checked Out' },
  { id: 'VIS-103', name: 'Anand Kumar', relation: 'Guardian', student: 'Sneha Iyer (B-102)', checkIn: '-', checkOut: '-', status: 'Pending' },
];

export default function VisitorManagement({ currentUser, onNotify }) {
  const isStudent = currentUser?.role === 'STUDENT';
  const [visitors, setVisitors] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : INITIAL_VISITORS;
    } catch {
      return INITIAL_VISITORS;
    }
  });
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ name: '', relation: 'Parent', student: currentUser?.name || '' });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(visitors));
    } catch {
      // ignore
    }
  }, [visitors]);

  const visibleRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return visitors.filter((v) => {
      if (isStudent && !v.student.toLowerCase().includes((currentUser?.firstName || '').toLowerCase())) {
        return false;
      }
      if (statusFilter !== 'ALL' && v.status !== statusFilter) return false;
      if (!q) return true;
      return v.name.toLowerCase().includes(q) || v.student.toLowerCase().includes(q);
    });
  }, [visitors, search, statusFilter, isStudent, currentUser]);

  const updateVisitor = (id, patch, msg) => {
    setVisitors((prev) => prev.map((v) => (v.id === id ? { ...v, ...patch } : v)));
    onNotify?.(msg);
  };

  const handleRequestVisitor = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    const nowTime = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    setVisitors((prev) => [
      {
        id: `VIS-${101 + prev.length}`,
        name: form.name.trim(),
        relation: form.relation,
        student: form.student || currentUser?.name || 'Hostel Resident',
        checkIn: isStudent ? '-' : nowTime,
        checkOut: '-',
        status: isStudent ? 'Pending' : 'Checked In',
      },
      ...prev,
    ]);
    setModalOpen(false);
    setForm({ name: '', relation: 'Parent', student: currentUser?.name || '' });
    onNotify?.(isStudent ? 'Visitor pass requested.' : 'Visitor checked in.');
  };

  const columns = [
    { key: 'id', label: 'Pass ID', render: (r) => <span className="fw-semibold text-dark">{r.id}</span> },
    { key: 'name', label: 'Visitor Name', render: (r) => <span className="fw-medium text-dark">{r.name}</span> },
    { key: 'relation', label: 'Relation' },
    { key: 'student', label: 'Visiting Student' },
    { key: 'checkIn', label: 'Check-In', cellClassName: 'ta-tabular text-muted' },
    { key: 'checkOut', label: 'Check-Out', cellClassName: 'ta-tabular text-muted' },
    {
      key: 'status',
      label: 'Status',
      render: (r) => (
        <StatusBadge
          label={r.status}
          variant={r.status === 'Checked In' ? 'brand' : r.status === 'Checked Out' ? 'success' : 'warning'}
        />
      ),
    },
    ...(!isStudent
      ? [
          {
            key: 'actions',
            label: 'Action',
            headerClassName: 'text-end',
            cellClassName: 'text-end',
            render: (r) => {
              const nowTime = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
              if (r.status === 'Pending') {
                return (
                  <button
                    type="button"
                    className="btn btn-sm btn-ta-primary"
                    onClick={() => updateVisitor(r.id, { status: 'Checked In', checkIn: nowTime }, `${r.name} checked in.`)}
                  >
                    Approve &amp; Check In
                  </button>
                );
              }
              if (r.status === 'Checked In') {
                return (
                  <button
                    type="button"
                    className="btn btn-sm btn-ta-outline"
                    onClick={() => updateVisitor(r.id, { status: 'Checked Out', checkOut: nowTime }, `${r.name} checked out.`)}
                  >
                    Check Out
                  </button>
                );
              }
              return <span className="text-muted small">Completed</span>;
            },
          },
        ]
      : []),
  ];

  return (
    <div className="d-flex flex-column gap-4">
      <div className="row g-3">
        <div className="col-6 col-md-3">
          <StatCard label="Total Visitors" value={visibleRows.length} unit="passes" dotColor="#1662e8" />
        </div>
        <div className="col-6 col-md-3">
          <StatCard label="Currently Inside" value={visibleRows.filter((v) => v.status === 'Checked In').length} unit="active" dotColor="#16a34a" />
        </div>
        <div className="col-6 col-md-3">
          <StatCard label="Pending Approval" value={visibleRows.filter((v) => v.status === 'Pending').length} unit="requests" dotColor="#f59e0b" />
        </div>
        <div className="col-6 col-md-3">
          <StatCard label="Checked Out" value={visibleRows.filter((v) => v.status === 'Checked Out').length} unit="today" dotColor="#1662e8" />
        </div>
      </div>

      <ContentCard
        title="Visitor Log & Gate Passes"
        subtitle="Manage hostel visitor check-ins, check-outs, and approvals."
        actions={
          <button type="button" className="btn btn-sm btn-ta-primary d-inline-flex align-items-center gap-1" onClick={() => setModalOpen(true)}>
            <Plus size={14} /> {isStudent ? 'Request Visitor Pass' : 'Log Visitor'}
          </button>
        }
      >
        <div className="row g-2 mb-3">
          <div className="col-12 col-sm-6 col-md-4">
            <div className="input-group input-group-sm">
              <span className="input-group-text bg-white border-end-0 text-muted">
                <Search size={14} />
              </span>
              <input
                type="search"
                className="form-control border-start-0"
                placeholder="Search visitor or student..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
          <div className="col-12 col-sm-6 col-md-3">
            <select className="form-select form-select-sm" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="ALL">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="Checked In">Checked In</option>
              <option value="Checked Out">Checked Out</option>
            </select>
          </div>
        </div>

        <DataTable
          columns={columns}
          rows={visibleRows}
          emptyText="No visitor records found."
          renderMobileCard={(r) => {
            const nowTime = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
            return (
              <div className="p-3 rounded-3 border bg-white d-flex flex-column gap-2">
                <div className="d-flex align-items-start justify-content-between gap-2">
                  <div>
                    <div className="fw-semibold text-dark">{r.name}</div>
                    <div className="text-muted" style={{ fontSize: '0.75rem' }}>
                      {r.relation} &bull; Visiting {r.student} ({r.room})
                    </div>
                  </div>
                  <StatusBadge
                    label={r.status}
                    variant={r.status === 'Checked In' ? 'success' : r.status === 'Pending' ? 'warning' : 'neutral'}
                  />
                </div>
                <div className="d-flex justify-content-between small text-muted pt-1 border-top">
                  <span>In: {r.checkIn || '—'}</span>
                  <span>Out: {r.checkOut || '—'}</span>
                </div>
                {!isStudent && r.status === 'Pending' && (
                  <button
                    type="button"
                    className="btn btn-sm btn-ta-primary w-100 mt-1"
                    onClick={() => updateVisitor(r.id, { status: 'Checked In', checkIn: nowTime }, `${r.name} checked in.`)}
                  >
                    Approve &amp; Check In
                  </button>
                )}
                {!isStudent && r.status === 'Checked In' && (
                  <button
                    type="button"
                    className="btn btn-sm btn-ta-outline w-100 mt-1"
                    onClick={() => updateVisitor(r.id, { status: 'Checked Out', checkOut: nowTime }, `${r.name} checked out.`)}
                  >
                    Check Out
                  </button>
                )}
              </div>
            );
          }}
        />
      </ContentCard>

      {modalOpen && (
        <div className="ta-modal-backdrop" onClick={() => setModalOpen(false)}>
          <div className="ta-modal-dialog" style={{ maxWidth: '440px' }} onClick={(e) => e.stopPropagation()}>
            <div className="d-flex align-items-center justify-content-between border-bottom px-4 py-3">
              <h3 className="h6 fw-semibold mb-0">{isStudent ? 'Request Visitor Pass' : 'Log New Visitor'}</h3>
              <button type="button" className="btn btn-sm btn-light" onClick={() => setModalOpen(false)}><X size={16} /></button>
            </div>
            <form onSubmit={handleRequestVisitor} className="p-4 d-flex flex-column gap-3">
              <div>
                <label className="form-label small fw-medium">Visitor Name</label>
                <input className="form-control form-control-sm" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div>
                <label className="form-label small fw-medium">Relation</label>
                <select className="form-select form-select-sm" value={form.relation} onChange={(e) => setForm({ ...form, relation: e.target.value })}>
                  <option value="Parent">Parent</option>
                  <option value="Guardian">Guardian</option>
                  <option value="Sibling">Sibling</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              {!isStudent && (
                <div>
                  <label className="form-label small fw-medium">Visiting Student &amp; Room</label>
                  <input className="form-control form-control-sm" value={form.student} onChange={(e) => setForm({ ...form, student: e.target.value })} required />
                </div>
              )}
              <div className="d-flex justify-content-end gap-2 mt-2">
                <button type="button" className="btn btn-sm btn-ta-outline" onClick={() => setModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-sm btn-ta-primary">Submit</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
