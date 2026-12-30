import React from 'react';
import { CreditCard, FilePlus2 } from 'lucide-react';
import ProgressRing from './ProgressRing';
import { formatINR } from '../../utils/feeFormat';

/**
 * Matches pandi-fmsg's SummaryCard.jsx + QuickActions.jsx visual layout verbatim:
 *   - Left col-xl-8: 4 .ta-card KPI boxes with 7px colored dot + bold ta-tabular value + unit
 *   - Right col-xl-4: 2 .ta-blue-action-card gradient buttons with .ta-blue-action-icon
 */
export default function FeeSummaryCards({
  summary,
  onOpenGenerate,
  onOpenRecordPayment,
  onOpenStructures,
}) {
  const s = summary || {
    totalStudents: 0,
    totalAssigned: 0,
    totalCollected: 0,
    totalPending: 0,
    partiallyPaidAmount: 0,
    fullyPaidStudents: 0,
    partiallyPaidStudents: 0,
    unpaidStudents: 0,
    overdueStudents: 0,
    completionPercentage: 0,
    collectionPercentage: 0,
  };

  const metrics = [
    {
      id: 'expected',
      label: 'Total Fees',
      dotColor: '#1662e8',
      value: formatINR(s.totalAssigned),
      unit: `${s.totalStudents.toLocaleString('en-IN')} students`,
    },
    {
      id: 'collected',
      label: 'Collected Fees',
      dotColor: '#16a34a',
      value: formatINR(s.totalCollected),
      unit: `${s.collectionPercentage.toFixed(1)}% collected`,
    },
    {
      id: 'pending',
      label: 'Pending Fees',
      dotColor: '#f59e0b',
      value: formatINR(s.totalPending),
      unit: `${(s.partiallyPaidStudents + s.unpaidStudents).toLocaleString('en-IN')} students`,
    },
    {
      id: 'overdue',
      label: 'Overdue Fees',
      dotColor: '#dc2626',
      value: s.overdueStudents.toLocaleString('en-IN'),
      unit: 'students overdue',
    },
  ];

  return (
    <div className="d-flex flex-column gap-4">
      {/* ROW 1: Exact mirror of FoodManagement SummaryCard (8) + QuickActions (4) */}
      <div className="row g-4 align-items-stretch">
        <div className="col-12 col-xl-8">
          <section className="row g-3 h-100" aria-label="Fee Management Summary">
            {metrics.map((m) => (
              <div key={m.id} className="col-6 col-md-3">
                <div className="ta-card h-100 d-flex flex-column justify-content-center p-3">
                  <div
                    className="d-flex align-items-center gap-2 text-muted mb-2"
                    style={{ fontSize: '0.78rem', fontWeight: 500 }}
                  >
                    <span
                      style={{
                        width: '7px',
                        height: '7px',
                        borderRadius: '9999px',
                        backgroundColor: m.dotColor,
                        display: 'inline-block',
                        flexShrink: 0,
                      }}
                    />
                    <span className="text-truncate">{m.label}</span>
                  </div>
                  <div className="d-flex flex-column gap-0">
                    <span
                      className="fs-5 fw-bold text-dark ta-tabular text-nowrap"
                      style={{ letterSpacing: '-0.02em', lineHeight: 1.25 }}
                    >
                      {m.value}
                    </span>
                    <span className="text-muted mt-1" style={{ fontSize: '0.74rem' }}>
                      {m.unit}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </section>
        </div>

        <div className="col-12 col-xl-4 hf-no-print">
          <section className="row g-3 h-100" aria-label="Fee Quick Actions">
            <div className="col-6">
              <button type="button" onClick={onOpenGenerate} className="ta-blue-action-card w-100 h-100">
                <span className="ta-blue-action-icon">
                  <FilePlus2 size={16} strokeWidth={2.2} />
                </span>
                <span className="fw-semibold" style={{ fontSize: '0.86rem' }}>
                  Generate fee charge
                </span>
              </button>
            </div>
            <div className="col-6">
              <button type="button" onClick={onOpenRecordPayment} className="ta-blue-action-card w-100 h-100">
                <span className="ta-blue-action-icon">
                  <CreditCard size={16} strokeWidth={2.2} />
                </span>
                <span className="fw-semibold" style={{ fontSize: '0.86rem' }}>
                  Record payment
                </span>
              </button>
            </div>
          </section>
        </div>
      </div>

      {/* ROW 2: Student Payment Completion Ring (7) + Money Collection Progress (5) */}
      <div className="row g-4 align-items-stretch">
        <div className="col-12 col-xl-8">
          <section className="ta-card h-100" aria-label="Student Payment Completion">
            <div className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-2 mb-3">
              <div>
                <h2 className="h6 fw-semibold text-dark mb-1">Student Payment Status</h2>
                <p className="text-muted small mb-0">
                  Overview of paid, partial, unpaid, and overdue students.
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenStructures}
                className="btn btn-sm btn-ta-outline text-nowrap hf-no-print"
              >
                Fee Structures
              </button>
            </div>

            <div className="d-flex flex-column flex-md-row align-items-center gap-4 pt-2">
              <div className="flex-shrink-0">
                <ProgressRing percent={s.completionPercentage} label="Fully Paid" size={146} />
              </div>
              <div className="row g-3 flex-grow-1 w-100" style={{ minWidth: 220 }}>
                <div className="col-6">
                  <div className="p-3 rounded-3 h-100" style={{ backgroundColor: '#f8fafc', border: '1px solid #eef0f4' }}>
                    <div className="d-flex align-items-center gap-2 text-muted mb-1" style={{ fontSize: '0.78rem', fontWeight: 500 }}>
                      <span className="rounded-circle flex-shrink-0" style={{ width: 8, height: 8, background: '#16a34a' }} />
                      <span>Fully Paid</span>
                    </div>
                    <div className="fs-4 fw-bold text-dark ta-tabular">
                      {s.fullyPaidStudents.toLocaleString('en-IN')}
                    </div>
                    <div className="text-muted" style={{ fontSize: '0.72rem' }}>
                      {s.totalStudents > 0 ? Math.round((s.fullyPaidStudents / s.totalStudents) * 100) : 0}% of students
                    </div>
                  </div>
                </div>
                <div className="col-6">
                  <div className="p-3 rounded-3 h-100" style={{ backgroundColor: '#f8fafc', border: '1px solid #eef0f4' }}>
                    <div className="d-flex align-items-center gap-2 text-muted mb-1" style={{ fontSize: '0.78rem', fontWeight: 500 }}>
                      <span className="rounded-circle flex-shrink-0" style={{ width: 8, height: 8, background: '#f59e0b' }} />
                      <span>Partially Paid</span>
                    </div>
                    <div className="fs-4 fw-bold text-dark ta-tabular">
                      {s.partiallyPaidStudents.toLocaleString('en-IN')}
                    </div>
                    <div className="text-muted" style={{ fontSize: '0.72rem' }}>
                      {s.totalStudents > 0 ? Math.round((s.partiallyPaidStudents / s.totalStudents) * 100) : 0}% of students
                    </div>
                  </div>
                </div>
                <div className="col-6">
                  <div className="p-3 rounded-3 h-100" style={{ backgroundColor: '#f8fafc', border: '1px solid #eef0f4' }}>
                    <div className="d-flex align-items-center gap-2 text-muted mb-1" style={{ fontSize: '0.78rem', fontWeight: 500 }}>
                      <span className="rounded-circle flex-shrink-0" style={{ width: 8, height: 8, background: '#1662e8' }} />
                      <span>Unpaid Students</span>
                    </div>
                    <div className="fs-4 fw-bold text-dark ta-tabular">
                      {s.unpaidStudents.toLocaleString('en-IN')}
                    </div>
                    <div className="text-muted" style={{ fontSize: '0.72rem' }}>
                      {s.totalStudents > 0 ? Math.round((s.unpaidStudents / s.totalStudents) * 100) : 0}% of students
                    </div>
                  </div>
                </div>
                <div className="col-6">
                  <div className="p-3 rounded-3 h-100" style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca' }}>
                    <div className="d-flex align-items-center gap-2 text-danger mb-1" style={{ fontSize: '0.78rem', fontWeight: 600 }}>
                      <span className="rounded-circle flex-shrink-0" style={{ width: 8, height: 8, background: '#dc2626' }} />
                      <span>Overdue Students</span>
                    </div>
                    <div className="fs-4 fw-bold text-danger ta-tabular">
                      {s.overdueStudents.toLocaleString('en-IN')}
                    </div>
                    <div className="text-danger" style={{ fontSize: '0.72rem', opacity: 0.85 }}>
                      requires follow-up
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="col-12 col-xl-4">
          <section className="ta-card h-100 d-flex flex-column justify-content-between" aria-label="Money Collection Progress">
            <div>
              <div className="d-flex align-items-start justify-content-between gap-2 mb-3">
                <div>
                  <h2 className="h6 fw-semibold text-dark mb-1">Collection Summary</h2>
                  <p className="text-muted small mb-0">Collected amount out of total fees.</p>
                </div>
                <span className="ta-pill ta-pill-success ta-tabular">
                  {s.collectionPercentage.toFixed(1)}%
                </span>
              </div>

              <div className="d-flex align-items-end justify-content-between mt-3">
                <div>
                  <div className="text-muted" style={{ fontSize: '0.74rem' }}>Collected</div>
                  <div className="fs-5 fw-bold text-success ta-tabular">
                    {formatINR(s.totalCollected)}
                  </div>
                </div>
                <div className="text-end">
                  <div className="text-muted" style={{ fontSize: '0.74rem' }}>Assigned</div>
                  <div className="fw-bold text-dark ta-tabular">
                    {formatINR(s.totalAssigned)}
                  </div>
                </div>
              </div>

              <div className="hf-progress-track hf-progress-track-lg mt-3">
                <div
                  className="hf-progress-fill"
                  style={{ width: `${Math.min(100, s.collectionPercentage)}%`, backgroundColor: '#16a34a' }}
                />
              </div>
            </div>

            <div className="row g-2 mt-4">
              <div className="col-6">
                <div className="border bg-light rounded-2 px-3 py-2">
                  <div className="text-muted" style={{ fontSize: '0.72rem' }}>Total Students</div>
                  <div className="fw-bold text-dark ta-tabular">
                    {s.totalStudents.toLocaleString('en-IN')}
                  </div>
                </div>
              </div>
              <div className="col-6">
                <div className="border bg-light rounded-2 px-3 py-2">
                  <div className="text-muted" style={{ fontSize: '0.72rem' }}>Pending Amount</div>
                  <div className="fw-bold text-danger ta-tabular">
                    {formatINR(s.totalPending)}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
