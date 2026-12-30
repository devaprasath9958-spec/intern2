import React from 'react';

export default function ContentCard({ title, subtitle, actions, className = '', children }) {
  return (
    <section className={`ta-card ${className}`}>
      {(title || subtitle || actions) && (
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-3">
          <div>
            {title && <h2 className="h6 fw-semibold text-dark mb-0">{title}</h2>}
            {subtitle && <p className="text-muted small mb-0 mt-1">{subtitle}</p>}
          </div>
          {actions && <div className="d-flex flex-wrap align-items-center gap-2">{actions}</div>}
        </div>
      )}
      {children}
    </section>
  );
}
