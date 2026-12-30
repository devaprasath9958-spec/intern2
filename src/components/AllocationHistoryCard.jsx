import React from 'react';

const ACTION_PILL_CLASS = {
  Allocated: 'ta-pill ta-pill-green',
  Transferred: 'ta-pill ta-pill-blue',
  'Checked Out': 'ta-pill ta-pill-neutral',
  Reserved: 'ta-pill ta-pill-amber',
  Maintenance: 'ta-pill ta-pill-amber',
  Room: 'ta-pill ta-pill-blue',
};

export default function AllocationHistoryCard({ history }) {
  return (
    <section className="ta-card h-100 d-flex flex-column" aria-label="Allocation History">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <div>
          <h2 className="h6 fw-semibold mb-0 text-dark">Allocation &amp; Room Log</h2>
          <p className="text-muted small mb-0">Recent bed assignments &amp; transfers</p>
        </div>
      </div>

      {history.length === 0 ? (
        <p className="text-muted small text-center py-4 mb-0">No recent room or bed activity.</p>
      ) : (
        <div
          className="d-flex flex-column ta-scrollbar flex-grow-1"
          style={{ maxHeight: '340px', overflowY: 'auto' }}
        >
          {history.slice(0, 12).map((item) => {
            const pillClass = ACTION_PILL_CLASS[item.action] || 'ta-pill ta-pill-neutral';
            return (
              <div
                key={item.id}
                className="ta-activity-row d-flex align-items-center justify-content-between gap-2 py-2"
              >
                <div className="min-w-0">
                  <div className="small text-dark fw-medium">{item.title}</div>
                  <div className="text-muted" style={{ fontSize: '0.73rem' }}>
                    {item.time}
                  </div>
                </div>
                <span className={`${pillClass} flex-shrink-0`}>{item.action}</span>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
