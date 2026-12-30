import React from 'react';

const DOT_COLOR_MAP = {
  blue: '#1662e8',
  green: '#16a34a',
  orange: '#f59e0b',
  purple: '#1662e8',
};

export default function StatCard({
  label,
  value,
  trend,
  tone = 'blue',
  onClick,
}) {
  const dotColor = DOT_COLOR_MAP[tone] || '#1662e8';

  return (
    <div
      className={`ta-card h-100 d-flex flex-column justify-content-center p-3 ${onClick ? 'cursor-pointer' : ''}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
    >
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
      <div className="d-flex align-items-baseline gap-2 flex-wrap">
        <span className="fs-4 fw-bold text-dark ta-tabular" style={{ letterSpacing: '-0.02em' }}>
          {value}
        </span>
        {trend !== undefined && trend !== null && (
          <span className="text-muted" style={{ fontSize: '0.74rem' }}>
            {trend}
          </span>
        )}
      </div>
    </div>
  );
}
