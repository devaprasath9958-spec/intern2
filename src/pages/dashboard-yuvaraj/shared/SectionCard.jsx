import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function SectionCard({
  title,
  actionLabel,
  onAction,
  headerRight,
  children,
  className = '',
  style,
}) {
  return (
    <section className={`ta-card ${className}`} style={style}>
      <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
        <h2 className="h6 fw-semibold text-dark mb-0">{title}</h2>

        {headerRight ? (
          headerRight
        ) : actionLabel ? (
          <button
            type="button"
            onClick={onAction}
            className="btn btn-link btn-sm p-0 text-decoration-none d-inline-flex align-items-center gap-1 fw-medium"
            style={{ color: 'var(--ta-brand)', fontSize: '0.8rem' }}
          >
            <span>{actionLabel}</span>
            <ArrowRight size={14} />
          </button>
        ) : null}
      </div>

      {children}
    </section>
  );
}
