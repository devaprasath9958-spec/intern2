import React, { useState } from 'react';
import { Plus, Pencil, Trash2, BedDouble } from 'lucide-react';
import { BED_STATUS } from '../data/roomBedData';

const STATUS_STYLES = {
  [BED_STATUS.AVAILABLE]: {
    dot: '#16a34a',
    pillBg: '#ecfdf3',
    pillColor: '#067647',
    pillBorder: '#abefc6',
  },
  [BED_STATUS.OCCUPIED]: {
    dot: '#1662e8',
    pillBg: '#eff4ff',
    pillColor: '#1662e8',
    pillBorder: '#b2ccff',
  },
  [BED_STATUS.RESERVED]: {
    dot: '#f59e0b',
    pillBg: '#fffaeb',
    pillColor: '#b54708',
    pillBorder: '#fedf89',
  },
  [BED_STATUS.MAINTENANCE]: {
    dot: '#ef4444',
    pillBg: '#fef3f2',
    pillColor: '#b42318',
    pillBorder: '#fecdca',
  },
};

function getRoomStatusBadge(roomBeds) {
  if (roomBeds.length === 0) {
    return { label: 'No Beds', className: 'ta-pill ta-pill-neutral' };
  }
  const occ = roomBeds.filter((b) => b.status === BED_STATUS.OCCUPIED).length;
  const avail = roomBeds.filter((b) => b.status === BED_STATUS.AVAILABLE).length;
  if (avail === roomBeds.length) {
    return { label: 'Available', className: 'ta-pill ta-pill-success' };
  }
  if (occ === roomBeds.length) {
    return { label: 'Full', className: 'ta-pill ta-pill-brand' };
  }
  return { label: 'Partly Occupied', className: 'ta-pill ta-pill-warning' };
}

export default function BuildingFloorRoomGrid({
  buildings,
  floors,
  rooms,
  bedsByRoom,
  studentsMap = {},
  canManageRooms,
  onAddRoom,
  onAddFloor,
  onSelectRoom,
  onDeleteRoom,
}) {
  const [selectedFloorByBuilding, setSelectedFloorByBuilding] = useState({});
  const [selectedTypeByBuilding, setSelectedTypeByBuilding] = useState({});

  const typeTabs = [
    { id: 'all', label: 'All Rooms' },
    { id: 'Single Room', label: 'Single' },
    { id: '2-Sharing (Double)', label: '2-Sharing' },
    { id: '3-Sharing (Triple)', label: '3-Sharing' },
    { id: '4-Sharing (Quad)', label: '4-Sharing' },
    { id: '6-Sharing Dormitory', label: 'Dormitory' },
  ];

  return (
    <div className="d-flex flex-column gap-4">
      {buildings.map((building) => {
        const bFloors = floors
          .filter((f) => f.buildingId === building.id)
          .sort((a, b) => a.floorNumber - b.floorNumber);

        const activeFloorId =
          selectedFloorByBuilding[building.id] &&
          bFloors.some((f) => f.id === selectedFloorByBuilding[building.id])
            ? selectedFloorByBuilding[building.id]
            : bFloors[0]?.id;

        const activeFloor = bFloors.find((f) => f.id === activeFloorId);
        const activeType = selectedTypeByBuilding[building.id] || 'all';

        const floorRooms = rooms.filter((r) => {
          if (r.buildingId !== building.id) return false;
          if (activeFloorId && r.floorId !== activeFloorId) return false;
          if (activeType !== 'all' && r.roomType !== activeType) return false;
          return true;
        });

        return (
          <section
            key={building.id}
            className="ta-card p-3 p-sm-4"
            aria-label={`${building.name} Rooms`}
          >
            {/* Building Header */}
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
              <div>
                <h2 className="h6 fw-semibold mb-0 text-dark">{building.name}</h2>
                <p className="text-muted small mb-0">View rooms, bed occupancy, and manage configuration.</p>
              </div>

              {/* Responsive Room Type Filter Tabs */}
              <div
                className="d-flex flex-wrap rounded-2 overflow-hidden border"
                role="tablist"
                aria-label={`${building.name} Room Types`}
              >
                {typeTabs.map((tab) => {
                  const isActive = activeType === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() =>
                        setSelectedTypeByBuilding((prev) => ({
                          ...prev,
                          [building.id]: tab.id,
                        }))
                      }
                      className="btn btn-sm border-0 rounded-0 px-2 px-sm-3 py-1 fw-semibold"
                      style={{
                        backgroundColor: isActive ? '#1662e8' : '#ffffff',
                        color: isActive ? '#ffffff' : '#475467',
                        fontSize: '0.75rem',
                      }}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Floor Tabs Strip + Add Floor */}
            <div
              className="d-flex flex-wrap align-items-center justify-content-between gap-2 px-3 py-2 rounded-3 mb-4"
              style={{ backgroundColor: '#fafbfc', border: '1px solid var(--ta-border)' }}
            >
              <div className="d-flex flex-wrap align-items-center gap-1" role="tablist">
                {bFloors.map((fl) => {
                  const isActive = fl.id === activeFloorId;
                  const floorRoomCount = rooms.filter(
                    (r) =>
                      r.buildingId === building.id &&
                      r.floorId === fl.id &&
                      (activeType === 'all' || r.roomType === activeType)
                  ).length;
                  return (
                    <button
                      key={fl.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() =>
                        setSelectedFloorByBuilding((prev) => ({
                          ...prev,
                          [building.id]: fl.id,
                        }))
                      }
                      className="btn btn-sm border-0 px-3 py-1 fw-semibold position-relative"
                      style={{
                        backgroundColor: 'transparent',
                        color: isActive ? '#1662e8' : '#667085',
                        borderBottom: isActive ? '2px solid #1662e8' : '2px solid transparent',
                        borderRadius: 0,
                        fontSize: '0.82rem',
                      }}
                    >
                      {fl.label} ({floorRoomCount})
                    </button>
                  );
                })}
              </div>

              {canManageRooms && (
                <button
                  type="button"
                  onClick={() => onAddFloor(building.id)}
                  className="btn btn-sm px-3 py-1 fw-semibold text-dark d-inline-flex align-items-center gap-1"
                  style={{
                    border: '1px dashed #94a3b8',
                    backgroundColor: '#ffffff',
                    borderRadius: '8px',
                    fontSize: '0.78rem',
                  }}
                >
                  <Plus size={14} />
                  <span>Add Floor</span>
                </button>
              )}
            </div>

            {/* Responsive Room Cards Grid (matching Manager layout) */}
            <div className="row g-3">
              {canManageRooms && (
                <div className="col-12 col-md-6 col-xl-4">
                  <button
                    type="button"
                    onClick={() => onAddRoom(building.id, activeFloorId)}
                    className="w-100 h-100 d-flex flex-column align-items-center justify-content-center gap-1 p-4 text-dark rbm-hover-card"
                    style={{
                      minHeight: '220px',
                      border: '1.5px dashed #cbd5e1',
                      borderRadius: '12px',
                      backgroundColor: '#fafbfc',
                    }}
                  >
                    <span className="fw-semibold text-primary" style={{ fontSize: '0.92rem' }}>
                      + Add Room
                    </span>
                    <span className="text-muted" style={{ fontSize: '0.76rem' }}>
                      to {building.name} {activeFloor ? `| ${activeFloor.label}` : ''}
                    </span>
                  </button>
                </div>
              )}

              {floorRooms.length === 0 ? (
                <div className="col d-flex align-items-center justify-content-center py-4 text-muted small">
                  No rooms on this floor for the selected type.
                </div>
              ) : (
                floorRooms.map((room) => {
                  const roomBeds = bedsByRoom[room.id] || [];
                  const badge = getRoomStatusBadge(roomBeds);
                  const occInRoom = roomBeds.filter((b) => b.status === BED_STATUS.OCCUPIED).length;
                  const availInRoom = roomBeds.filter((b) => b.status === BED_STATUS.AVAILABLE).length;
                  const hasOccupied = occInRoom > 0;

                  return (
                    <div key={room.id} className="col-12 col-md-6 col-xl-4">
                      <article
                        className="p-3 rounded-3 h-100 d-flex flex-column justify-content-between gap-3 bg-white"
                        style={{
                          border: '1px solid #eef0f4',
                          boxShadow: '0 2px 8px rgba(16, 24, 40, 0.03)',
                        }}
                      >
                        <div>
                          {/* Room Header */}
                          <div className="d-flex align-items-start justify-content-between gap-2 mb-1">
                            <div className="min-w-0">
                              <h3 className="fw-semibold text-dark mb-0" style={{ fontSize: '1rem' }}>
                                Room {room.roomNumber}
                              </h3>
                              <div className="text-muted mt-1" style={{ fontSize: '0.78rem' }}>
                                {building.name} | {activeFloor?.label || 'Floor'} | {room.roomType}
                              </div>
                            </div>
                            <div className="d-flex flex-column align-items-end gap-1 flex-shrink-0">
                              <span className={badge.className}>{badge.label}</span>
                              <span className="text-muted fw-semibold ta-tabular" style={{ fontSize: '0.73rem' }}>
                                ₹{Number(room.monthlyRent).toLocaleString('en-IN')}/mo
                              </span>
                            </div>
                          </div>

                          {/* Occupancy Summary */}
                          <div
                            className="d-flex align-items-center justify-content-between mt-3 mb-2 pt-2 border-top"
                            style={{ fontSize: '0.8rem' }}
                          >
                            <span className="fw-semibold text-dark ta-tabular">
                              {occInRoom} / {roomBeds.length} Beds Occupied
                            </span>
                            <span className="text-muted ta-tabular">
                              {availInRoom} available
                            </span>
                          </div>

                          {/* Clean Bed List (same understandable format as Manager) */}
                          <div className="d-flex flex-column gap-2">
                            {roomBeds.map((bed) => {
                              const st = STATUS_STYLES[bed.status] || STATUS_STYLES[BED_STATUS.AVAILABLE];
                              const student = bed.studentId ? studentsMap[bed.studentId] : null;
                              const statusLabel = student
                                ? `Occupied – ${student.name}`
                                : bed.status;

                              return (
                                <div
                                  key={bed.id}
                                  className="w-100 px-3 py-2 rounded-3 d-flex align-items-center justify-content-between gap-2"
                                  style={{
                                    backgroundColor: '#f8fafc',
                                    border: '1px solid #eef0f4',
                                    minHeight: '40px',
                                  }}
                                >
                                  <span className="d-flex align-items-center gap-2 min-w-0">
                                    <BedDouble size={15} style={{ color: st.dot, flexShrink: 0 }} />
                                    <span className="fw-semibold text-dark flex-shrink-0" style={{ fontSize: '0.84rem' }}>
                                      Bed {bed.bedNumber}
                                    </span>
                                  </span>

                                  <span
                                    className="px-2 py-0 rounded-pill fw-semibold text-truncate"
                                    style={{
                                      fontSize: '0.73rem',
                                      lineHeight: '22px',
                                      maxWidth: '62%',
                                      backgroundColor: st.pillBg,
                                      color: st.pillColor,
                                      border: `1px solid ${st.pillBorder}`,
                                    }}
                                  >
                                    {statusLabel}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        {/* Actions Footer */}
                        {canManageRooms && (
                          <div className="d-flex align-items-center gap-2 pt-2 border-top">
                            <button
                              type="button"
                              onClick={() => onSelectRoom(room)}
                              className="btn btn-sm btn-ta-outline flex-grow-1 d-inline-flex align-items-center justify-content-center gap-1"
                              style={{ minHeight: '36px' }}
                            >
                              <Pencil size={13} />
                              <span>Edit</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onDeleteRoom(room)}
                              title={
                                hasOccupied
                                  ? 'Cannot delete room with occupied beds'
                                  : 'Delete room'
                              }
                              className={`btn btn-sm btn-ta-outline flex-grow-1 text-danger d-inline-flex align-items-center justify-content-center gap-1 ${
                                hasOccupied ? 'opacity-50' : ''
                              }`}
                              style={{ minHeight: '36px' }}
                            >
                              <Trash2 size={13} />
                              <span>Delete</span>
                            </button>
                          </div>
                        )}
                      </article>
                    </div>
                  );
                })
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
