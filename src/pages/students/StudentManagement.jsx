import React, { useState, useEffect, useMemo } from 'react';
import { Plus, Search, Eye, Pencil, X } from 'lucide-react';
import StatCard from '../../components/common/StatCard';
import ContentCard from '../../components/common/ContentCard';
import StatusBadge from '../../components/common/StatusBadge';
import DataTable from '../../components/common/DataTable';

const STORAGE_KEY = 'codespark_students_v1';

const INITIAL_STUDENTS = [
  { id: 'STU-1001', name: 'Rahul Verma', room: 'A-104', block: 'Block A', department: 'CSE', year: '3rd Year', phone: '9876543210', status: 'Active' },
  { id: 'STU-1002', name: 'Karthik Reddy', room: 'A-204', block: 'Block A', department: 'ECE', year: '2nd Year', phone: '9876501234', status: 'Active' },
  { id: 'STU-1003', name: 'Sneha Iyer', room: 'B-102', block: 'Block B', department: 'IT', year: '4th Year', phone: '9845012345', status: 'Active' },
  { id: 'STU-1004', name: 'Aditya Sharma', room: 'A-301', block: 'Block A', department: 'MECH', year: '1st Year', phone: '9822011223', status: 'On Leave' },
  { id: 'STU-1005', name: 'Priya Nair', room: 'B-205', block: 'Block B', department: 'CSE', year: '2nd Year', phone: '9811122334', status: 'Active' },
  { id: 'STU-1006', name: 'Vikash Kumar', room: 'C-110', block: 'Block C', department: 'EEE', year: '3rd Year', phone: '9800112233', status: 'Checked Out' },
];

export default function StudentManagement({ onNotify }) {
  const [students, setStudents] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : INITIAL_STUDENTS;
    } catch {
      return INITIAL_STUDENTS;
    }
  });
  const [search, setSearch] = useState('');
  const [blockFilter, setBlockFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [viewStudent, setViewStudent] = useState(null);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', room: '', block: 'Block A', department: 'CSE', year: '1st Year', phone: '', status: 'Active' });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
    } catch {
      // ignore
    }
  }, [students]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return students.filter((s) => {
      if (blockFilter !== 'ALL' && s.block !== blockFilter) return false;
      if (statusFilter !== 'ALL' && s.status !== statusFilter) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.id.toLowerCase().includes(q) ||
        s.room.toLowerCase().includes(q)
      );
    });
  }, [students, search, blockFilter, statusFilter]);

  const pageSize = 5;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const pagedRows = filtered.slice((page - 1) * pageSize, page * pageSize);

  const activeCount = students.filter((s) => s.status === 'Active').length;
  const leaveCount = students.filter((s) => s.status === 'On Leave').length;

  const openAdd = () => {
    setEditing(null);
    setForm({ name: '', room: '', block: 'Block A', department: 'CSE', year: '1st Year', phone: '', status: 'Active' });
    setModalOpen(true);
  };

  const openEdit = (stu) => {
    setEditing(stu);
    setForm({ ...stu });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.room.trim()) return;
    if (editing) {
      setStudents((prev) => prev.map((s) => (s.id === editing.id ? { ...s, ...form } : s)));
      onNotify?.(`Updated student ${form.name}.`);
    } else {
      const nextId = `STU-${1001 + students.length}`;
      setStudents((prev) => [{ id: nextId, ...form }, ...prev]);
      onNotify?.(`Added student ${form.name}.`);
    }
    setModalOpen(false);
  };

  const columns = [
    { key: 'id', label: 'ID', render: (r) => <span className="fw-semibold text-dark">{r.id}</span> },
    { key: 'name', label: 'Student Name', render: (r) => <span className="fw-medium text-dark">{r.name}</span> },
    { key: 'room', label: 'Room & Block', render: (r) => `${r.room} · ${r.block}` },
    { key: 'department', label: 'Department', render: (r) => `${r.department} (${r.year})` },
    { key: 'phone', label: 'Phone', cellClassName: 'ta-tabular text-muted' },
    {
      key: 'status',
      label: 'Status',
      render: (r) => (
        <StatusBadge
          label={r.status}
          variant={r.status === 'Active' ? 'success' : r.status === 'On Leave' ? 'warning' : 'neutral'}
        />
      ),
    },
    {
      key: 'actions',
      label: 'Actions',
      headerClassName: 'text-end',
      cellClassName: 'text-end',
      render: (r) => (
        <div className="d-inline-flex gap-1">
          <button type="button" className="btn btn-sm btn-ta-outline p-1" onClick={() => setViewStudent(r)} title="View">
            <Eye size={14} />
          </button>
          <button type="button" className="btn btn-sm btn-ta-outline p-1" onClick={() => openEdit(r)} title="Edit">
            <Pencil size={14} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="d-flex flex-column gap-4">
      <div className="row g-3">
        <div className="col-6 col-md-3">
          <StatCard label="Total Students" value={students.length} unit="enrolled" dotColor="#1662e8" />
        </div>
        <div className="col-6 col-md-3">
          <StatCard label="Active Residents" value={activeCount} unit="in hostel" dotColor="#16a34a" />
        </div>
        <div className="col-6 col-md-3">
          <StatCard label="On Leave" value={leaveCount} unit="students" dotColor="#f59e0b" />
        </div>
        <div className="col-6 col-md-3">
          <StatCard label="Hostel Blocks" value={3} unit="A, B, C" dotColor="#1662e8" />
        </div>
      </div>

      <ContentCard
        title="Student Directory"
        subtitle="Manage hostel student records, room assignments, and status."
        actions={
          <button type="button" className="btn btn-sm btn-ta-primary d-inline-flex align-items-center gap-1" onClick={openAdd}>
            <Plus size={14} /> Add Student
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
                placeholder="Search name, ID, or room..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
              />
            </div>
          </div>
          <div className="col-6 col-md-3">
            <select
              className="form-select form-select-sm"
              value={blockFilter}
              onChange={(e) => {
                setBlockFilter(e.target.value);
                setPage(1);
              }}
            >
              <option value="ALL">All Blocks</option>
              <option value="Block A">Block A</option>
              <option value="Block B">Block B</option>
              <option value="Block C">Block C</option>
            </select>
          </div>
          <div className="col-6 col-md-3">
            <select
              className="form-select form-select-sm"
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
            >
              <option value="ALL">All Statuses</option>
              <option value="Active">Active</option>
              <option value="On Leave">On Leave</option>
              <option value="Checked Out">Checked Out</option>
            </select>
          </div>
        </div>

        <DataTable
          columns={columns}
          rows={pagedRows}
          emptyText="No students match your filters."
          renderMobileCard={(row) => (
            <div className="p-3 rounded-3 border bg-white d-flex flex-column gap-2">
              <div className="d-flex align-items-start justify-content-between gap-2">
                <div>
                  <div className="fw-semibold text-dark">{row.name}</div>
                  <div className="text-muted ta-tabular" style={{ fontSize: '0.75rem' }}>
                    {row.id} &bull; {row.course}
                  </div>
                </div>
                <StatusBadge
                  label={row.status}
                  variant={row.status === 'Active' ? 'success' : row.status === 'On Leave' ? 'warning' : 'neutral'}
                />
              </div>
              <div className="d-flex flex-wrap justify-content-between gap-2 small text-muted pt-1 border-top">
                <span>{row.block} &bull; Room {row.room}</span>
                <span className="ta-tabular">{row.phone}</span>
              </div>
              <div className="d-flex gap-2 pt-1">
                <button type="button" className="btn btn-sm btn-ta-outline flex-grow-1" onClick={() => setViewRow(row)}>
                  View
                </button>
                <button type="button" className="btn btn-sm btn-ta-primary flex-grow-1" onClick={() => openEdit(row)}>
                  Edit
                </button>
              </div>
            </div>
          )}
        />

        <div className="d-flex align-items-center justify-content-between mt-3">
          <span className="text-muted small">
            Showing {pagedRows.length} of {filtered.length} students
          </span>
          <div className="d-flex gap-1">
            <button
              type="button"
              className="btn btn-sm btn-ta-outline"
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
            >
              Prev
            </button>
            <button
              type="button"
              className="btn btn-sm btn-ta-outline"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </button>
          </div>
        </div>
      </ContentCard>

      {modalOpen && (
        <div className="ta-modal-backdrop" onClick={() => setModalOpen(false)}>
          <div className="ta-modal-dialog" style={{ maxWidth: '520px' }} onClick={(e) => e.stopPropagation()}>
            <div className="d-flex align-items-center justify-content-between border-bottom px-4 py-3">
              <h3 className="h6 fw-semibold mb-0">{editing ? 'Edit Student' : 'Add New Student'}</h3>
              <button type="button" className="btn btn-sm btn-light" onClick={() => setModalOpen(false)}>
                <X size={16} />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-4">
              <div className="row g-3">
                <div className="col-sm-6">
                  <label className="form-label small fw-medium">Full Name</label>
                  <input className="form-control form-control-sm" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                </div>
                <div className="col-sm-6">
                  <label className="form-label small fw-medium">Room Number</label>
                  <input className="form-control form-control-sm" value={form.room} onChange={(e) => setForm({ ...form, room: e.target.value })} required />
                </div>
                <div className="col-sm-6">
                  <label className="form-label small fw-medium">Block</label>
                  <select className="form-select form-select-sm" value={form.block} onChange={(e) => setForm({ ...form, block: e.target.value })}>
                    <option value="Block A">Block A</option>
                    <option value="Block B">Block B</option>
                    <option value="Block C">Block C</option>
                  </select>
                </div>
                <div className="col-sm-6">
                  <label className="form-label small fw-medium">Phone</label>
                  <input className="form-control form-control-sm" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                </div>
                <div className="col-sm-6">
                  <label className="form-label small fw-medium">Department</label>
                  <input className="form-control form-control-sm" value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} />
                </div>
                <div className="col-sm-6">
                  <label className="form-label small fw-medium">Status</label>
                  <select className="form-select form-select-sm" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                    <option value="Active">Active</option>
                    <option value="On Leave">On Leave</option>
                    <option value="Checked Out">Checked Out</option>
                  </select>
                </div>
              </div>
              <div className="d-flex justify-content-end gap-2 mt-4">
                <button type="button" className="btn btn-sm btn-ta-outline" onClick={() => setModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-sm btn-ta-primary">{editing ? 'Update' : 'Save Student'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {viewStudent && (
        <div className="ta-modal-backdrop" onClick={() => setViewStudent(null)}>
          <div className="ta-modal-dialog p-4" style={{ maxWidth: '420px' }} onClick={(e) => e.stopPropagation()}>
            <div className="d-flex justify-content-between align-items-center border-bottom pb-2 mb-3">
              <h3 className="h6 fw-semibold mb-0">{viewStudent.name}</h3>
              <button type="button" className="btn btn-sm btn-light" onClick={() => setViewStudent(null)}><X size={15} /></button>
            </div>
            <div className="small d-flex flex-column gap-2">
              <div><strong className="text-muted">Student ID:</strong> {viewStudent.id}</div>
              <div><strong className="text-muted">Room:</strong> {viewStudent.room} ({viewStudent.block})</div>
              <div><strong className="text-muted">Department:</strong> {viewStudent.department} · {viewStudent.year}</div>
              <div><strong className="text-muted">Phone:</strong> {viewStudent.phone}</div>
              <div><strong className="text-muted">Status:</strong> <StatusBadge label={viewStudent.status} variant={viewStudent.status === 'Active' ? 'success' : 'warning'} /></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
