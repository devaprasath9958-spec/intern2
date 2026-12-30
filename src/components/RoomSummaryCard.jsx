import React from 'react';

export default function RoomSummaryCard({ totalRooms, totalBeds, occupiedBeds, availableBeds }) {
  const metrics = [
    {
      id: 'total-rooms',
      label: 'Total Rooms',
      value: totalRooms,
      unit: 'rooms',
      dotColor: '#1662e8',
    },
    {
      id: 'total-beds',
      label: 'Total Beds',
      value: totalBeds,
      unit: 'beds',
      dotColor: '#1662e8',
    },
    {
      id: 'occupied-beds',
      label: 'Occupied Beds',
      value: occupiedBeds,
      unit: 'assigned',
      dotColor: '#f59e0b',
    },
    {
      id: 'available-beds',
      label: 'Available Beds',
      value: availableBeds,
      unit: 'ready',
      dotColor: '#16a34a',
    },
  ];

  return (
    <section className="row g-3 h-100" aria-label="Room and Bed Summary">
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
            <div className="d-flex align-items-baseline gap-1 flex-wrap">
              <span
                className="fs-4 fw-bold text-dark ta-tabular"
                style={{ letterSpacing: '-0.02em' }}
              >
                {m.value}
              </span>
              <span className="text-muted" style={{ fontSize: '0.74rem' }}>
                {m.unit}
              </span>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
