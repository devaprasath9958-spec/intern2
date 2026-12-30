import React from 'react';
import { BED_STATUS } from '../data/roomBedData';

export default function OccupancyChart({
  occupiedCount,
  availableCount,
  reservedCount,
  maintenanceCount,
  buildings = [],
  rooms = [],
  beds = [],
}) {
  const total = occupiedCount + availableCount + reservedCount + maintenanceCount;
  const occupiedPct = total > 0 ? Math.round((occupiedCount / total) * 100) : 0;

  const statusItems = [
    {
      label: 'Occupied Beds',
      count: occupiedCount,
      pct: total > 0 ? Math.round((occupiedCount / total) * 100) : 0,
      color: '#1662e8',
    },
    {
      label: 'Available Beds',
      count: availableCount,
      pct: total > 0 ? Math.round((availableCount / total) * 100) : 0,
      color: '#16a34a',
    },
    {
      label: 'Reserved Beds',
      count: reservedCount,
      pct: total > 0 ? Math.round((reservedCount / total) * 100) : 0,
      color: '#f59e0b',
    },
    {
      label: 'Maintenance Beds',
      count: maintenanceCount,
      pct: total > 0 ? Math.round((maintenanceCount / total) * 100) : 0,
      color: '#ef4444',
    },
  ];

  const blockBreakdown = buildings.map((blk) => {
    const blkRoomIds = new Set(rooms.filter((r) => r.buildingId === blk.id).map((r) => r.id));
    const blkBeds = beds.filter((b) => blkRoomIds.has(b.roomId));
    const occ = blkBeds.filter((b) => b.status === BED_STATUS.OCCUPIED).length;
    const pct = blkBeds.length > 0 ? Math.round((occ / blkBeds.length) * 100) : 0;
    return {
      id: blk.id,
      name: blk.name,
      occupied: occ,
      total: blkBeds.length,
      pct,
    };
  });

  return (
    <section
      className="ta-card h-100 d-flex flex-column justify-content-between gap-3"
      aria-label="Occupancy Overview"
    >
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
        <div>
          <h2 className="h6 fw-semibold mb-0 text-dark">Occupancy Overview</h2>
          <p className="text-muted small mb-0">Total beds and current allocation breakdown.</p>
        </div>
        <span className="ta-pill ta-pill-brand ta-tabular">
          Total Beds: {total}
        </span>
      </div>

      {/* Overall Occupancy Bar */}
      <div className="p-3 rounded-3 border" style={{ backgroundColor: '#f8fafc', borderColor: '#eef0f4' }}>
        <div className="d-flex align-items-baseline justify-content-between mb-2">
          <div>
            <span className="fs-3 fw-bold text-dark ta-tabular" style={{ letterSpacing: '-0.02em' }}>
              {occupiedPct}%
            </span>
            <span className="text-muted small ms-2">occupied</span>
          </div>
          <span className="text-muted small fw-medium ta-tabular">
            {occupiedCount} / {total} beds
          </span>
        </div>

        <div
          className="d-flex overflow-hidden rounded-pill"
          style={{ height: '10px', backgroundColor: '#e2e8f0', gap: '2px' }}
        >
          {statusItems.map((item) =>
            item.count > 0 ? (
              <div
                key={item.label}
                title={`${item.label}: ${item.count} (${item.pct}%)`}
                style={{
                  width: `${(item.count / Math.max(total, 1)) * 100}%`,
                  backgroundColor: item.color,
                  transition: 'width 0.3s ease',
                }}
              />
            ) : null
          )}
        </div>
      </div>

      {/* 4 Breakdown Rows */}
      <div className="row g-2">
        {statusItems.map((item) => (
          <div key={item.label} className="col-6">
            <div
              className="p-2 px-3 rounded-3 h-100 d-flex align-items-center justify-content-between bg-white"
              style={{ border: '1px solid #eef0f4' }}
            >
              <div className="min-w-0">
                <div className="d-flex align-items-center gap-2 text-dark fw-medium" style={{ fontSize: '0.78rem' }}>
                  <span
                    style={{
                      width: '7px',
                      height: '7px',
                      borderRadius: '9999px',
                      backgroundColor: item.color,
                      display: 'inline-block',
                      flexShrink: 0,
                    }}
                  />
                  <span className="text-truncate">{item.label}</span>
                </div>
                <div className="text-muted ta-tabular" style={{ fontSize: '0.72rem' }}>
                  {item.pct}% of total
                </div>
              </div>
              <span className="fs-5 fw-bold text-dark ta-tabular ms-2">{item.count}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Block-wise Progress */}
      {blockBreakdown.length > 0 && (
        <div className="d-flex flex-column gap-2 pt-2 border-top">
          {blockBreakdown.map((blk) => (
            <div key={blk.id}>
              <div className="d-flex justify-content-between align-items-center mb-1" style={{ fontSize: '0.78rem' }}>
                <span className="fw-medium text-dark">{blk.name}</span>
                <span className="text-muted ta-tabular">
                  {blk.occupied} / {blk.total} beds ({blk.pct}%)
                </span>
              </div>
              <div className="progress" style={{ height: '6px', backgroundColor: '#eef0f4' }}>
                <div
                  className="progress-bar"
                  role="progressbar"
                  style={{ width: `${blk.pct}%`, backgroundColor: '#1662e8' }}
                  aria-valuenow={blk.pct}
                  aria-valuemin={0}
                  aria-valuemax={100}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
