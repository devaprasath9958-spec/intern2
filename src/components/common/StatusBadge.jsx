import React from 'react';

const VARIANT_MAP = {
  success: 'ta-pill-success',
  warning: 'ta-pill-warning',
  danger: 'ta-pill-danger',
  brand: 'ta-pill-brand',
  neutral: 'ta-pill-neutral',
};

export default function StatusBadge({ label, variant = 'neutral' }) {
  const cls = VARIANT_MAP[variant] || VARIANT_MAP.neutral;
  return <span className={`ta-pill ${cls}`}>{label}</span>;
}
