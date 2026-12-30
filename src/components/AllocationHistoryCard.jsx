import React from 'react';

const ACTION_PILL_CLASS = {
  Allocated: 'ta-pill-success',
  Transferred: 'ta-pill-brand',
  'Checked Out': 'ta-pill-neutral',
  Reserved: 'ta-pill-warning',
  Maintenance: 'ta-pill-danger',
  Room: 'ta-pill-brand',
};

export default function AllocationHistoryCard({ history }) {
  const visibleHistory = history.slice(0, 6);

  return (
    <section className="ta-card h-100 d-flex flex-column" aria-label="Recent Room Activities">
      <div className="mb-3">
        <h2 className="h6 fw-semibold mb-1 text-dark">Recent Room Activities</h2>
        <p className="text-muted small mb-0">Latest room updates and bed allocations.</p>
      </div>

      {visibleHistory.length === 0 ? (
        <p className="text-muted small text-center py-4 mb-0">No recent room or bed activity.</p>
      ) : (
        <div className="d-flex flex-column">
          {visibleHistory.map((item, idx) => {
            const pillClass = ACTION_PILL_CLASS[item.action] || 'ta-pill-neutral';
            return (
              <div
                key={item.id}
                className={`d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-2 py-3 ${
                  idx < visibleHistory.length - 1 ? 'border-bottom' : ''
                }`}
              >
                <span className="small text-dark">{String(item.title || '').replace(/\s*[•·]\s*/g, ' | ')}</span>
                <div className="d-flex align-items-center gap-3 flex-shrink-0">
                  <span className={`ta-pill ${pillClass}`}>{item.action}</span>
                  <span className="text-muted ta-tabular" style={{ fontSize: '0.75rem' }}>
                    {item.time}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
