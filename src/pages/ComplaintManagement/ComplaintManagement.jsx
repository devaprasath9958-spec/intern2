import React, { useState, useEffect, useMemo } from 'react';
import {
  Search,
  Eye,
  Reply,
  Paperclip,
  Upload,
  Send,
  X,
  RotateCcw,
} from 'lucide-react';

const STORAGE_KEY = 'codespark_complaints_module_v3';

const CATEGORIES = ['Food', 'Room', 'Electricity', 'Water', 'Wi-Fi', 'Others'];
const STATUSES = ['Pending', 'In Progress', 'Resolved', 'Rejected'];
const STAFF_LIST = [
  'Unassigned',
  'Hostel Warden',
  'Mess Supervisor',
  'Electrician Team',
  'Plumbing Team',
  'Wi-Fi / IT Support',
  'Housekeeping Staff',
];

const INITIAL_COMPLAINTS = [
  {
    id: 'CMP-1005',
    studentId: 'usr-student',
    studentName: 'Rahul Verma',
    roomNumber: 'A-104',
    category: 'Food',
    subject: 'Poor lunch quality in mess',
    description:
      'Food quality is not good again today. Rice was undercooked and sambar was too watery during afternoon lunch.',
    date: '2026-12-29',
    time: '01:15 PM',
    status: 'Pending',
    assignedTo: 'Mess Supervisor',
    attachmentName: '',
    attachmentData: null,
    response: '',
    respondedBy: '',
    respondedAt: '',
  },
  {
    id: 'CMP-1004',
    studentId: 'usr-student',
    studentName: 'Rahul Verma',
    roomNumber: 'A-104',
    category: 'Wi-Fi',
    subject: 'Frequent Wi-Fi disconnection',
    description:
      'Wi-Fi signal drops every 10 minutes near Room A-104 study desk during evening hours.',
    date: '2026-12-27',
    time: '07:45 PM',
    status: 'In Progress',
    assignedTo: 'Wi-Fi / IT Support',
    attachmentName: 'speedtest.png',
    attachmentData: null,
    response:
      'IT team checked the Block A access point and scheduled a firmware upgrade for tomorrow morning.',
    respondedBy: 'Arjun Mehta (Warden)',
    respondedAt: '28 Dec 2026 | 10:15 AM',
  },
  {
    id: 'CMP-1003',
    studentId: 'STU-102',
    studentName: 'Vignesh S',
    roomNumber: 'B-203',
    category: 'Electricity',
    subject: 'Ceiling fan not working',
    description:
      'The ceiling fan in Room B-203 stopped rotating last night. Please send an electrician to repair it.',
    date: '2026-12-27',
    time: '03:20 PM',
    status: 'Resolved',
    assignedTo: 'Electrician Team',
    attachmentName: '',
    attachmentData: null,
    response:
      'Electrician replaced the faulty capacitor and tested the fan. Working normally now.',
    respondedBy: 'Vikram Nair (Admin)',
    respondedAt: '27 Dec 2026 | 05:10 PM',
  },
  {
    id: 'CMP-1002',
    studentId: 'STU-103',
    studentName: 'Deepak M',
    roomNumber: 'C-105',
    category: 'Room',
    subject: 'Request for extra blanket',
    description:
      'Nights are getting cold in Block C. Requesting one extra blanket for Room C-105.',
    date: '2026-12-26',
    time: '09:12 PM',
    status: 'Resolved',
    assignedTo: 'Housekeeping Staff',
    attachmentName: '',
    attachmentData: null,
    response: 'One extra blanket has been issued from the hostel store to Room C-105.',
    respondedBy: 'Vikram Nair (Admin)',
    respondedAt: '27 Dec 2026 | 09:30 AM',
  },
  {
    id: 'CMP-1001',
    studentId: 'usr-student',
    studentName: 'Rahul Verma',
    roomNumber: 'A-104',
    category: 'Water',
    subject: 'Low washroom water pressure',
    description: 'Water pressure in the washroom tap is very low during morning peak hours.',
    date: '2026-12-20',
    time: '08:10 AM',
    status: 'Resolved',
    assignedTo: 'Plumbing Team',
    attachmentName: '',
    attachmentData: null,
    response:
      'Plumber cleared the blocked valve on the 1st-floor pipeline. Pressure is restored.',
    respondedBy: 'Vikram Nair (Admin)',
    respondedAt: '20 Dec 2026 | 02:40 PM',
  },
];

function loadComplaints() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Fallback to seed data
  }
  return INITIAL_COMPLAINTS;
}

function formatDate(isoDate) {
  if (!isoDate) return '';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ];
  return `${parts[2]} ${months[parseInt(parts[1], 10) - 1] || parts[1]} ${parts[0]}`;
}

function getNow() {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  let h = now.getHours();
  const m = String(now.getMinutes()).padStart(2, '0');
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  const date = `${yyyy}-${mm}-${dd}`;
  const time = `${String(h).padStart(2, '0')}:${m} ${ampm}`;
  return { date, time, label: `${formatDate(date)} | ${time}` };
}

function getStatusPillClass(status) {
  if (status === 'Resolved') return 'ta-pill ta-pill-success';
  if (status === 'In Progress') return 'ta-pill ta-pill-brand';
  if (status === 'Rejected') return 'ta-pill ta-pill-danger';
  return 'ta-pill ta-pill-warning';
}

export default function ComplaintManagement({ currentUser, onShowToast }) {
  const [complaints, setComplaints] = useState(loadComplaints);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('');
  const [localNotice, setLocalNotice] = useState('');

  // Student Submit Form state
  const [category, setCategory] = useState('');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [attachment, setAttachment] = useState(null);
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');

  // Modal state
  const [viewComplaint, setViewComplaint] = useState(null);
  const [respondComplaint, setRespondComplaint] = useState(null);
  const [respondAssign, setRespondAssign] = useState('Unassigned');
  const [respondStatus, setRespondStatus] = useState('Pending');
  const [respondText, setRespondText] = useState('');
  const [respondError, setRespondError] = useState('');

  const isStaff = currentUser?.role === 'ADMIN' || currentUser?.role === 'MANAGER';
  const roleLabel =
    currentUser?.role === 'ADMIN'
      ? 'Admin'
      : currentUser?.role === 'MANAGER'
      ? 'Manager'
      : 'Student';

  const notify = (msg) => {
    if (onShowToast) {
      onShowToast(msg);
    } else {
      setLocalNotice(msg);
      setTimeout(() => setLocalNotice(''), 3200);
    }
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(complaints));
    } catch {
      const slim = complaints.map((c) => ({ ...c, attachmentData: null }));
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(slim));
      } catch {
        // Ignore storage errors
      }
    }
  }, [complaints]);

  const counts = useMemo(() => {
    const total = complaints.length;
    const pending = complaints.filter((c) => c.status === 'Pending').length;
    const inProgress = complaints.filter((c) => c.status === 'In Progress').length;
    const resolved = complaints.filter((c) => c.status === 'Resolved').length;
    return { total, pending, inProgress, resolved };
  }, [complaints]);

  const filteredStaffComplaints = useMemo(() => {
    const q = search.trim().toLowerCase();
    return complaints.filter((c) => {
      const okCat = categoryFilter === 'All' || c.category === categoryFilter;
      const okStatus = statusFilter === 'All' || c.status === statusFilter;
      const okDate = !dateFilter || c.date === dateFilter;
      const okQuery =
        !q ||
        c.studentName.toLowerCase().includes(q) ||
        c.roomNumber.toLowerCase().includes(q) ||
        (c.subject || '').toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q);
      return okCat && okStatus && okDate && okQuery;
    });
  }, [complaints, search, categoryFilter, statusFilter, dateFilter]);

  const myComplaints = useMemo(() => {
    if (!currentUser) return [];
    return complaints.filter(
      (c) =>
        c.studentId === currentUser.id ||
        c.studentName.toLowerCase() === (currentUser.name || '').toLowerCase()
    );
  }, [complaints, currentUser]);

  const handleResetFilters = () => {
    setSearch('');
    setCategoryFilter('All');
    setStatusFilter('All');
    setDateFilter('');
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setFormError('File exceeds the 5 MB limit. Please choose a smaller file.');
      e.target.value = '';
      return;
    }
    setFormError('');
    if (file.type.startsWith('image/') && file.size <= 450 * 1024) {
      const reader = new FileReader();
      reader.onload = () => setAttachment({ name: file.name, dataUrl: reader.result });
      reader.readAsDataURL(file);
    } else {
      setAttachment({ name: file.name, dataUrl: null });
    }
  };

  const handleStudentSubmit = (e) => {
    e.preventDefault();
    if (!category) {
      setFormError('Please select a complaint category.');
      return;
    }
    if (subject.trim().length < 4) {
      setFormError('Please enter a brief complaint title (at least 4 characters).');
      return;
    }
    if (description.trim().length < 10) {
      setFormError('Please enter a complaint description (at least 10 characters).');
      return;
    }

    setFormError('');
    const now = getNow();
    const maxNum = complaints.reduce((acc, item) => {
      const m = String(item.id).match(/(\d+)$/);
      const n = m ? parseInt(m[1], 10) : 1000;
      return n > acc ? n : acc;
    }, 1000);

    const newRecord = {
      id: `CMP-${maxNum + 1}`,
      studentId: currentUser.id,
      studentName: currentUser.name,
      roomNumber: 'A-104',
      category,
      subject: subject.trim(),
      description: description.trim(),
      date: now.date,
      time: now.time,
      status: 'Pending',
      assignedTo: 'Unassigned',
      attachmentName: attachment ? attachment.name : '',
      attachmentData: attachment ? attachment.dataUrl : null,
      response: '',
      respondedBy: '',
      respondedAt: '',
    };

    setComplaints((prev) => [newRecord, ...prev]);
    setCategory('');
    setSubject('');
    setDescription('');
    setAttachment(null);
    setFormSuccess(`Complaint ${newRecord.id} submitted successfully.`);
    notify(`Complaint ${newRecord.id} submitted successfully.`);
    setTimeout(() => setFormSuccess(''), 3500);
  };

  const handleInlineStatusChange = (id, newStatus) => {
    if (!isStaff || !STATUSES.includes(newStatus)) return;
    setComplaints((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: newStatus } : c))
    );
    notify('Complaint status updated successfully.');
  };

  const openRespondModal = (complaint) => {
    if (!isStaff) return;
    setRespondComplaint(complaint);
    setRespondAssign(complaint.assignedTo || 'Unassigned');
    setRespondStatus(complaint.status || 'Pending');
    setRespondText(complaint.response || '');
    setRespondError('');
  };

  const handleSaveResponse = (e) => {
    e.preventDefault();
    if (!isStaff || !respondComplaint) return;
    if (!respondText.trim()) {
      setRespondError('Please write a response before saving.');
      return;
    }

    const now = getNow();
    const updatedBy = `${currentUser.name} (${roleLabel})`;

    setComplaints((prev) =>
      prev.map((c) =>
        c.id === respondComplaint.id
          ? {
              ...c,
              assignedTo: respondAssign,
              status: respondStatus,
              response: respondText.trim(),
              respondedBy: updatedBy,
              respondedAt: now.label,
            }
          : c
      )
    );
    setRespondComplaint(null);
    notify('Complaint response submitted successfully.');
  };

  const hasActiveFilters =
    search.trim() !== '' ||
    categoryFilter !== 'All' ||
    statusFilter !== 'All' ||
    dateFilter !== '';

  return (
    <div className="d-flex flex-column gap-4">
      {localNotice && (
        <div className="alert alert-success py-2 small mb-0">{localNotice}</div>
      )}

      {isStaff ? (
        <>
          {/* OVERVIEW CARDS */}
          <section className="row g-3" aria-label="Complaint Overview">
            {[
              {
                label: 'Total Complaints',
                value: counts.total,
                desc: 'All submitted issues',
                dot: '#1662e8',
              },
              {
                label: 'Pending Complaints',
                value: counts.pending,
                desc: 'Awaiting staff review',
                dot: '#f59e0b',
              },
              {
                label: 'In Progress',
                value: counts.inProgress,
                desc: 'Currently being resolved',
                dot: '#1662e8',
              },
              {
                label: 'Resolved Complaints',
                value: counts.resolved,
                desc: 'Completed issues',
                dot: '#16a34a',
              },
            ].map((m) => (
              <div key={m.label} className="col-6 col-md-3">
                <div className="ta-card p-3 h-100 d-flex flex-column justify-content-center">
                  <div
                    className="d-flex align-items-center gap-2 text-muted mb-2"
                    style={{ fontSize: '0.78rem', fontWeight: 500 }}
                  >
                    <span
                      style={{
                        width: '7px',
                        height: '7px',
                        borderRadius: '9999px',
                        backgroundColor: m.dot,
                        display: 'inline-block',
                        flexShrink: 0,
                      }}
                    />
                    <span className="text-truncate">{m.label}</span>
                  </div>
                  <div className="fs-4 fw-bold text-dark ta-tabular mb-1" style={{ lineHeight: 1.15 }}>
                    {m.value}
                  </div>
                  <div className="text-muted text-truncate" style={{ fontSize: '0.73rem' }}>
                    {m.desc}
                  </div>
                </div>
              </div>
            ))}
          </section>

          {/* SEARCH AND FILTER BAR */}
          <section className="ta-card py-3" aria-label="Search and Filter Complaints">
            <div className="row g-2 align-items-center">
              <div className="col-12 col-md-4">
                <div className="input-group input-group-sm">
                  <span className="input-group-text bg-white border-end-0 text-muted">
                    <Search size={14} />
                  </span>
                  <input
                    type="search"
                    className="form-control border-start-0"
                    placeholder="Search student, ID, or room..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
              </div>

              <div className="col-6 col-sm-4 col-md-2">
                <select
                  className="form-select form-select-sm"
                  aria-label="Filter by category"
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                >
                  <option value="All">All Categories</option>
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-6 col-sm-4 col-md-2">
                <select
                  className="form-select form-select-sm"
                  aria-label="Filter by status"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="All">All Statuses</option>
                  {STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-12 col-sm-4 col-md-3">
                <input
                  type="date"
                  className="form-control form-control-sm"
                  aria-label="Filter by date"
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                />
              </div>

              {hasActiveFilters && (
                <div className="col-12 col-md-1 d-flex justify-content-md-end">
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="btn btn-sm btn-ta-outline w-100 d-inline-flex align-items-center justify-content-center gap-1"
                    title="Reset filters"
                  >
                    <RotateCcw size={13} />
                    <span className="d-md-none">Reset</span>
                  </button>
                </div>
              )}
            </div>
          </section>

          {/* COMPLAINT CARDS LIST */}
          <section className="ta-card" aria-label="Complaint List">
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-4">
              <div>
                <h2 className="h6 fw-semibold text-dark mb-1">
                  Complaint Records ({filteredStaffComplaints.length})
                </h2>
                <p className="text-muted small mb-0">
                  {roleLabel} View | Review student issues, assign staff, and update status.
                </p>
              </div>
            </div>

            {filteredStaffComplaints.length === 0 ? (
              <div className="text-center text-muted py-5 small">
                No complaints match your current filters.
              </div>
            ) : (
              <div className="row g-4">
                {filteredStaffComplaints.map((c) => (
                  <div key={c.id} className="col-12 col-xl-6">
                    <article
                      className="p-4 rounded-3 h-100 d-flex flex-column justify-content-between gap-3 bg-white"
                      style={{
                        border: '1px solid #eef0f4',
                        boxShadow: '0 2px 10px rgba(16, 24, 40, 0.03)',
                      }}
                    >
                      {/* Top Header: ID, Student, Room & Status */}
                      <div className="d-flex flex-column gap-3">
                        <div className="d-flex align-items-start justify-content-between gap-3 pb-3 border-bottom">
                          <div className="min-w-0">
                            <div className="d-flex flex-wrap align-items-center gap-2 mb-1">
                              <span className="text-muted fw-semibold ta-tabular" style={{ fontSize: '0.76rem' }}>
                                {c.id}
                              </span>
                              <span className="ta-pill ta-pill-brand">{c.category}</span>
                            </div>
                            <div className="d-flex flex-wrap align-items-center gap-2">
                              <span className="fw-semibold text-dark" style={{ fontSize: '0.96rem' }}>
                                {c.studentName}
                              </span>
                              <span className="badge bg-light text-dark border fw-medium">
                                Room {c.roomNumber}
                              </span>
                            </div>
                          </div>
                          <span className={`${getStatusPillClass(c.status)} flex-shrink-0`}>
                            {c.status}
                          </span>
                        </div>

                        {/* Title + Readable Description */}
                        <div className="py-1">
                          <h3 className="fw-semibold text-dark mb-2" style={{ fontSize: '1rem', lineHeight: 1.4 }}>
                            {c.subject}
                          </h3>
                          <p
                            className="text-muted mb-0"
                            style={{
                              fontSize: '0.86rem',
                              lineHeight: 1.6,
                              display: '-webkit-box',
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: 'vertical',
                              overflow: 'hidden',
                            }}
                          >
                            {c.description}
                          </p>
                          {c.attachmentName && (
                            <div className="mt-2">
                              <span className="ta-pill ta-pill-neutral d-inline-flex align-items-center gap-1">
                                <Paperclip size={11} /> {c.attachmentName}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Footer: Metadata & Actions */}
                      <div className="pt-3 border-top d-flex flex-column gap-3">
                        <div
                          className="p-2 px-3 rounded-3 d-flex flex-wrap align-items-center justify-content-between gap-2"
                          style={{ backgroundColor: '#f8fafc', fontSize: '0.78rem' }}
                        >
                          <span className="text-muted">
                            Submitted: <strong className="text-dark fw-medium">{formatDate(c.date)}, {c.time}</strong>
                          </span>
                          <span className="text-muted">
                            Assigned: <strong className="text-dark fw-medium">{c.assignedTo || 'Unassigned'}</strong>
                          </span>
                        </div>

                        <div className="d-flex flex-wrap align-items-center gap-2">
                          <button
                            type="button"
                            className="btn btn-ta-outline btn-sm d-inline-flex align-items-center justify-content-center gap-1 flex-grow-1 flex-sm-grow-0 px-3"
                            style={{ minHeight: '36px' }}
                            onClick={() => setViewComplaint(c)}
                          >
                            <Eye size={14} /> View Details
                          </button>
                          <button
                            type="button"
                            className="btn btn-ta-primary btn-sm d-inline-flex align-items-center justify-content-center gap-1 flex-grow-1 flex-sm-grow-0 px-3"
                            style={{ minHeight: '36px' }}
                            onClick={() => openRespondModal(c)}
                          >
                            <Reply size={14} /> Respond
                          </button>
                          <select
                            className="form-select form-select-sm ms-sm-auto"
                            style={{ width: 'auto', minHeight: '36px', fontSize: '0.8rem' }}
                            value={c.status}
                            onChange={(e) => handleInlineStatusChange(c.id, e.target.value)}
                            aria-label={`Update status for ${c.id}`}
                          >
                            {STATUSES.map((st) => (
                              <option key={st} value={st}>
                                Status: {st}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </article>
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      ) : (
        <>
          {/* STUDENT SUBMIT COMPLAINT FORM */}
          <div className="ta-card">
            <div className="mb-3">
              <h2 className="h6 fw-semibold text-dark mb-1">Submit a Complaint</h2>
              <p className="text-muted small mb-0">
                Report a hostel issue for quick review ({currentUser?.name} | Room A-104)
              </p>
            </div>

            {formError && <div className="alert alert-danger py-2 small">{formError}</div>}
            {formSuccess && <div className="alert alert-success py-2 small">{formSuccess}</div>}

            <form onSubmit={handleStudentSubmit}>
              <div className="row g-3 mb-3">
                <div className="col-12 col-md-4">
                  <label className="form-label small fw-semibold text-dark">
                    Complaint Category <span className="text-danger">*</span>
                  </label>
                  <select
                    className="form-select"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                  >
                    <option value="">Select Category</option>
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-12 col-md-8">
                  <label className="form-label small fw-semibold text-dark">
                    Complaint Title <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    maxLength={100}
                    placeholder="Short title (e.g., Ceiling fan not working)"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="mb-3">
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <label className="form-label small fw-semibold text-dark mb-0">
                    Complaint Description <span className="text-danger">*</span>
                  </label>
                  <span className="text-muted" style={{ fontSize: '0.75rem' }}>
                    {description.length} / 600
                  </span>
                </div>
                <textarea
                  className="form-control"
                  rows={4}
                  maxLength={600}
                  placeholder="Describe your issue clearly (location, timing, urgency)..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                />
              </div>

              <div className="mb-4">
                <label className="form-label small fw-semibold text-dark">
                  Attach Image / File <span className="text-muted fw-normal">(Optional, Max 5MB)</span>
                </label>
                <div
                  className="p-3 rounded-3 d-flex align-items-center justify-content-between flex-wrap gap-2"
                  style={{
                    border: '1.5px dashed #d0d5dd',
                    backgroundColor: '#f9fafb',
                  }}
                >
                  <div className="d-flex align-items-center gap-2">
                    <Upload size={18} style={{ color: '#1662e8' }} />
                    <span className="small text-dark fw-medium">
                      {attachment ? attachment.name : 'Choose an image or PDF file (optional)'}
                    </span>
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    {attachment && (
                      <button
                        type="button"
                        className="btn btn-ta-outline btn-sm"
                        onClick={() => setAttachment(null)}
                      >
                        Remove
                      </button>
                    )}
                    <label className="btn btn-ta-outline btn-sm mb-0" style={{ cursor: 'pointer' }}>
                      Browse File
                      <input
                        type="file"
                        accept="image/*,.pdf"
                        className="d-none"
                        onChange={handleFileChange}
                      />
                    </label>
                  </div>
                </div>
              </div>

              <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                <span className="text-muted small">
                  Your complaint will be reviewed by the Hostel Admin &amp; Manager.
                </span>
                <button
                  type="submit"
                  className="btn btn-ta-primary px-4 py-2 d-inline-flex align-items-center gap-2"
                >
                  <Send size={15} /> Submit Complaint
                </button>
              </div>
            </form>
          </div>

          {/* STUDENT MY COMPLAINTS CARDS */}
          <section className="ta-card" aria-label="My Complaints">
            <div className="mb-4">
              <h2 className="h6 fw-semibold text-dark mb-1">
                My Complaints ({myComplaints.length})
              </h2>
              <p className="text-muted small mb-0">
                Track status and read Admin / Manager responses for your submitted complaints.
              </p>
            </div>

            {myComplaints.length === 0 ? (
              <div className="text-center text-muted py-5 small">
                You have not submitted any complaints yet.
              </div>
            ) : (
              <div className="row g-3">
                {myComplaints.map((c) => (
                  <div key={c.id} className="col-12 col-lg-6">
                    <article
                      className="p-3 rounded-3 h-100 d-flex flex-column justify-content-between gap-3 bg-white"
                      style={{
                        border: '1px solid #eef0f4',
                        boxShadow: '0 2px 8px rgba(16, 24, 40, 0.03)',
                      }}
                    >
                      <div>
                        <div className="d-flex align-items-start justify-content-between gap-2 mb-2">
                          <div className="d-flex flex-wrap align-items-center gap-2">
                            <span className="ta-pill ta-pill-brand">{c.category}</span>
                            <span className="text-muted ta-tabular" style={{ fontSize: '0.75rem' }}>
                              {c.id}
                            </span>
                          </div>
                          <span className={`${getStatusPillClass(c.status)} flex-shrink-0`}>
                            {c.status}
                          </span>
                        </div>

                        <h3 className="fw-semibold text-dark mb-1" style={{ fontSize: '0.95rem' }}>
                          {c.subject}
                        </h3>
                        <p className="text-muted mb-2" style={{ fontSize: '0.84rem', lineHeight: 1.5 }}>
                          {c.description}
                        </p>

                        <div className="p-2 px-3 rounded-3 bg-light small">
                          {c.response ? (
                            <span className="text-dark">
                              <strong>Response:</strong> {c.response}
                            </span>
                          ) : (
                            <span style={{ color: '#b45309', fontWeight: 500 }}>
                              Awaiting response from Admin / Manager
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="d-flex align-items-center justify-content-between gap-2 pt-2 border-top">
                        <span className="text-muted" style={{ fontSize: '0.75rem' }}>
                          Submitted: {formatDate(c.date)} | {c.time}
                        </span>
                        <button
                          type="button"
                          className="btn btn-ta-outline btn-sm d-inline-flex align-items-center gap-1"
                          onClick={() => setViewComplaint(c)}
                        >
                          <Eye size={13} /> View Details
                        </button>
                      </div>
                    </article>
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      )}

      {/* VIEW COMPLAINT DETAILS MODAL */}
      {viewComplaint && (
        <div
          className="modal d-block"
          tabIndex={-1}
          style={{ backgroundColor: 'rgba(16, 24, 40, 0.45)' }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setViewComplaint(null);
          }}
        >
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content border-0 shadow-lg rounded-4">
              <div className="modal-header border-bottom">
                <div>
                  <div className="fw-semibold" style={{ fontSize: '0.72rem', color: '#1662e8' }}>
                    COMPLAINT DETAILS
                  </div>
                  <h5 className="modal-title fw-bold text-dark">
                    {viewComplaint.id} | {viewComplaint.subject}
                  </h5>
                </div>
                <button
                  type="button"
                  className="btn btn-sm btn-light"
                  onClick={() => setViewComplaint(null)}
                >
                  <X size={16} />
                </button>
              </div>
              <div className="modal-body d-flex flex-column gap-3">
                <div className="row g-2">
                  <div className="col-6">
                    <div className="p-2 px-3 rounded-3 bg-light border">
                      <div className="text-muted" style={{ fontSize: '0.7rem' }}>
                        STUDENT
                      </div>
                      <div className="fw-semibold small text-dark">
                        {viewComplaint.studentName}
                      </div>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="p-2 px-3 rounded-3 bg-light border">
                      <div className="text-muted" style={{ fontSize: '0.7rem' }}>
                        ROOM &amp; CATEGORY
                      </div>
                      <div className="fw-semibold small text-dark">
                        Room {viewComplaint.roomNumber} | {viewComplaint.category}
                      </div>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="p-2 px-3 rounded-3 bg-light border">
                      <div className="text-muted" style={{ fontSize: '0.7rem' }}>
                        SUBMITTED DATE
                      </div>
                      <div className="fw-semibold small text-dark">
                        {formatDate(viewComplaint.date)} | {viewComplaint.time}
                      </div>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="p-2 px-3 rounded-3 bg-light border">
                      <div className="text-muted" style={{ fontSize: '0.7rem' }}>
                        STATUS &amp; ASSIGNED STAFF
                      </div>
                      <div className="d-flex flex-wrap align-items-center gap-2 mt-1">
                        <span className={getStatusPillClass(viewComplaint.status)}>
                          {viewComplaint.status}
                        </span>
                        <span className="small text-dark fw-medium">
                          {viewComplaint.assignedTo || 'Unassigned'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-3 border bg-white">
                  <div className="text-muted fw-semibold mb-1" style={{ fontSize: '0.72rem' }}>
                    COMPLAINT DESCRIPTION
                  </div>
                  <p className="mb-0 small text-dark" style={{ lineHeight: 1.55 }}>
                    {viewComplaint.description}
                  </p>
                </div>

                {viewComplaint.attachmentName && (
                  <div className="p-2 px-3 rounded-3 border bg-light small">
                    <Paperclip size={13} className="me-1" />
                    <strong>Attachment:</strong> {viewComplaint.attachmentName}
                    {viewComplaint.attachmentData && (
                      <img
                        src={viewComplaint.attachmentData}
                        alt={viewComplaint.attachmentName}
                        className="img-fluid rounded mt-2 d-block"
                        style={{ maxHeight: '200px' }}
                      />
                    )}
                  </div>
                )}

                {viewComplaint.response ? (
                  <div
                    className="p-3 rounded-3"
                    style={{
                      backgroundColor: '#ecf3ff',
                      border: '1px solid #cfe0ff',
                      borderLeft: '4px solid #1662e8',
                    }}
                  >
                    <div
                      className="d-flex justify-content-between flex-wrap gap-1 mb-1 fw-semibold"
                      style={{ fontSize: '0.76rem', color: '#1662e8' }}
                    >
                      <span>Response | {viewComplaint.respondedBy || 'Hostel Staff'}</span>
                      <span>{viewComplaint.respondedAt}</span>
                    </div>
                    <p className="mb-0 small text-dark" style={{ lineHeight: 1.5 }}>
                      {viewComplaint.response}
                    </p>
                  </div>
                ) : (
                  <div
                    className="p-3 rounded-3 small"
                    style={{
                      backgroundColor: '#fffbeb',
                      border: '1px solid #fedf89',
                      color: '#b45309',
                    }}
                  >
                    No response yet. Pending review from Admin / Manager.
                  </div>
                )}
              </div>
              <div className="modal-footer border-top">
                <button
                  type="button"
                  className="btn btn-ta-outline btn-sm"
                  onClick={() => setViewComplaint(null)}
                >
                  Close
                </button>
                {isStaff && (
                  <button
                    type="button"
                    className="btn btn-ta-primary btn-sm"
                    onClick={() => {
                      const target = viewComplaint;
                      setViewComplaint(null);
                      openRespondModal(target);
                    }}
                  >
                    Respond / Update Status
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* RESPOND MODAL (ADMIN / MANAGER ONLY) */}
      {isStaff && respondComplaint && (
        <div
          className="modal d-block"
          tabIndex={-1}
          style={{ backgroundColor: 'rgba(16, 24, 40, 0.45)' }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setRespondComplaint(null);
          }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <form onSubmit={handleSaveResponse} className="modal-content border-0 shadow-lg rounded-4">
              <div className="modal-header border-bottom">
                <div>
                  <div className="fw-semibold" style={{ fontSize: '0.72rem', color: '#1662e8' }}>
                    RESPOND TO COMPLAINT
                  </div>
                  <h5 className="modal-title fw-bold text-dark">
                    {respondComplaint.id} | {respondComplaint.studentName}
                  </h5>
                </div>
                <button
                  type="button"
                  className="btn btn-sm btn-light"
                  onClick={() => setRespondComplaint(null)}
                >
                  <X size={16} />
                </button>
              </div>
              <div className="modal-body d-flex flex-column gap-3">
                <div
                  className="p-2 px-3 rounded-3 small"
                  style={{ backgroundColor: '#ecf3ff', border: '1px solid #cfe0ff' }}
                >
                  <strong>{respondComplaint.subject}:</strong> {respondComplaint.description}
                </div>

                {respondError && (
                  <div className="alert alert-danger py-2 small mb-0">{respondError}</div>
                )}

                <div className="row g-2">
                  <div className="col-12 col-sm-6">
                    <label className="form-label small fw-semibold">Assign Staff</label>
                    <select
                      className="form-select form-select-sm"
                      value={respondAssign}
                      onChange={(e) => setRespondAssign(e.target.value)}
                    >
                      {STAFF_LIST.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="col-12 col-sm-6">
                    <label className="form-label small fw-semibold">Update Status</label>
                    <select
                      className="form-select form-select-sm"
                      value={respondStatus}
                      onChange={(e) => setRespondStatus(e.target.value)}
                    >
                      {STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="form-label small fw-semibold">
                    {roleLabel} Response <span className="text-danger">*</span>
                  </label>
                  <textarea
                    className="form-control"
                    rows={4}
                    placeholder="Write your response or resolution notes for the student..."
                    value={respondText}
                    onChange={(e) => setRespondText(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="modal-footer border-top">
                <button
                  type="button"
                  className="btn btn-ta-outline btn-sm"
                  onClick={() => setRespondComplaint(null)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-ta-primary btn-sm">
                  Save Response
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
