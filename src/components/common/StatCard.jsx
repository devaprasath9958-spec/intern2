import React from 'react';

export default function StatCard({ label, value, unit, dotColor = '#1662e8' }) {
  return (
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
            backgroundColor: dotColor,
            display: 'inline-block',
            flexShrink: 0,
          }}
        />
        <span className="text-truncate">{label}</span>
      </div>
      <div className="d-flex align-items-baseline gap-1 flex-wrap">
        <span className="fs-4 fw-bold text-dark ta-tabular" style={{ letterSpacing: '-0.02em' }}>
          {value}
        </span>
        {unit && (
          <span className="text-muted" style={{ fontSize: '0.74rem' }}>
            {unit}
          </span>
        )}
      </div>
    </div>
  );
}
