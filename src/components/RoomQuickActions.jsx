import React from 'react';
import { BedDouble, Plus } from 'lucide-react';

export default function RoomQuickActions({ canAllocateBeds, canManageRooms, onAllocateBed, onAddRoom }) {
  if (!canAllocateBeds && !canManageRooms) {
    return null;
  }

  return (
    <section className="row g-3 h-100" aria-label="Quick Actions">
      {canAllocateBeds && (
        <div className={canManageRooms ? 'col-6' : 'col-12'}>
          <button
            type="button"
            onClick={onAllocateBed}
            className="ta-blue-action-card w-100 h-100"
          >
            <span className="ta-blue-action-icon">
              <BedDouble size={16} strokeWidth={2.2} />
            </span>
            <span className="fw-semibold" style={{ fontSize: '0.86rem' }}>
              Allocate bed
            </span>
          </button>
        </div>
      )}

      {canManageRooms && (
        <div className={canAllocateBeds ? 'col-6' : 'col-12'}>
          <button
            type="button"
            onClick={onAddRoom}
            className="ta-blue-action-card w-100 h-100"
          >
            <span className="ta-blue-action-icon">
              <Plus size={16} strokeWidth={2.4} />
            </span>
            <span className="fw-semibold" style={{ fontSize: '0.86rem' }}>
              Add room
            </span>
          </button>
        </div>
      )}
    </section>
  );
}
