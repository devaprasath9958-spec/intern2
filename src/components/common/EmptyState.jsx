import React from 'react';

export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="text-center py-5 px-3">
      {Icon && (
        <div className="ta-stat-icon mx-auto mb-3">
          <Icon size={20} />
        </div>
      )}
      <h3 className="h6 fw-semibold text-dark mb-1">{title}</h3>
      {description && <p className="text-muted small mb-3">{description}</p>}
      {action}
    </div>
  );
}
