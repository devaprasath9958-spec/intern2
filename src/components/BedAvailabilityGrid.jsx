import React from 'react';
import { BedDouble, Eye, UserPlus, Pencil, Trash2 } from 'lucide-react';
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
  const occupied = roomBeds.filter((b) => b.status === BED_STATUS.OCCUPIED).length;
  const available = roomBeds.filter((b) => b.status === BED_STATUS.AVAILABLE).length;
  if (available === roomBeds.length) {
    return { label: 'Available', className: 'ta-pill ta-pill-success' };
  }
  if (occupied === roomBeds.length) {
    return { label: 'Full', className: 'ta-pill ta-pill-brand' };
  }
  return { label: 'Partly Occupied', className: 'ta-pill ta-pill-warning' };
}

export default function BedAvailabilityGrid({
  rooms,
  bedsByRoom,
  buildingsMap,
  floorsMap,
  studentsMap,
  canAllocateBeds,
  canManageRooms = false,
  onSelectBed,
  onAllocateRoom,
  onEditRoom,
  onDeleteRoom,
}) {
  const groupedFloors = React.useMemo(() => {
    const groups = new Map();
    rooms.forEach((room) => {
      const building = buildingsMap[room.buildingId]?.name || 'Hostel';
      const floor = floorsMap[room.floorId]?.label || 'Floor';
      const key = `${room.buildingId}::${room.floorId}`;
      if (!groups.has(key)) {
        groups.set(key, {
          key,
          title: `${building} – ${floor}`,
          rooms: [],
        });
      }
      groups.get(key).rooms.push(room);
    });
    return Array.from(groups.values());
  }, [rooms, buildingsMap, floorsMap]);

  return (
    <section className="ta-card d-flex flex-column" aria-label="Room Availability">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-4">
        <div>
          <h2 className="h6 fw-semibold mb-1 text-dark">Room Availability</h2>
          <p className="text-muted small mb-0">View rooms and check available beds.</p>
        </div>

        {/* Status Legend */}
        <div className="d-flex flex-wrap align-items-center gap-3" style={{ fontSize: '0.76rem' }}>
          {Object.entries(STATUS_STYLES).map(([status, st]) => (
            <span key={status} className="d-inline-flex align-items-center gap-1 text-muted fw-medium">
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '9999px',
                  backgroundColor: st.dot,
                  display: 'inline-block',
                }}
              />
              {status}
            </span>
          ))}
        </div>
      </div>

      {groupedFloors.length === 0 ? (
        <div className="text-center py-5 text-muted small">
          No rooms match the current filters. Try clearing filters or add a new room.
        </div>
      ) : (
        <div className="d-flex flex-column gap-4">
          {groupedFloors.map((group) => {
            const floorBeds = group.rooms.flatMap((r) => bedsByRoom[r.id] || []);
            const floorAvail = floorBeds.filter((b) => b.status === BED_STATUS.AVAILABLE).length;
            const floorOcc = floorBeds.filter((b) => b.status === BED_STATUS.OCCUPIED).length;

            return (
              <div key={group.key}>
                {/* Block & Floor Heading */}
                <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3 pb-2 border-bottom">
                  <div className="d-flex align-items-center gap-2">
                    <h3 className="h6 fw-semibold text-dark mb-0">{group.title}</h3>
                    <span className="ta-pill ta-pill-neutral">
                      {group.rooms.length} {group.rooms.length === 1 ? 'Room' : 'Rooms'}
                    </span>
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <span className="ta-pill ta-pill-success">{floorAvail} Available</span>
                    <span className="ta-pill ta-pill-brand">{floorOcc} Occupied</span>
                  </div>
                </div>

                {/* Responsive Room Cards Grid: 3 cols wide desktop, 2 cols tablet/laptop, 1 col mobile */}
                <div className="row g-3">
                  {group.rooms.map((room) => {
                    const roomBeds = bedsByRoom[room.id] || [];
                    const badge = getRoomStatusBadge(roomBeds);
                    const occInRoom = roomBeds.filter((b) => b.status === BED_STATUS.OCCUPIED).length;
                    const availInRoom = roomBeds.filter((b) => b.status === BED_STATUS.AVAILABLE).length;
                    const buildingName = buildingsMap[room.buildingId]?.name || 'Block';
                    const floorName = floorsMap[room.floorId]?.label || 'Floor';
                    const primaryBed = roomBeds[0] || null;

                    return (
                      <div key={room.id} className="col-12 col-md-6 col-xl-4">
                        <article
                          className="p-3 rounded-3 h-100 d-flex flex-column justify-content-between gap-3 bg-white"
                          style={{
                            border: '1px solid #eef0f4',
                            boxShadow: '0 2px 8px rgba(16, 24, 40, 0.03)',
                          }}
                        >
                          {/* Room Header */}
                          <div>
                            <div className="d-flex align-items-start justify-content-between gap-2 mb-1">
                              <div className="min-w-0">
                                <h4 className="fw-semibold text-dark mb-0" style={{ fontSize: '1rem' }}>
                                  Room {room.roomNumber}
                                </h4>
                                <div className="text-muted mt-1" style={{ fontSize: '0.78rem' }}>
                                  {buildingName} | {floorName} | {room.roomType}
                                </div>
                              </div>
                              <span className={`${badge.className} flex-shrink-0`}>
                                {badge.label}
                              </span>
                            </div>

                            {/* Occupancy Count + Progress Bar */}
                            <div className="mt-3 mb-3 pt-2 border-top">
                              <div
                                className="d-flex align-items-center justify-content-between mb-2"
                                style={{ fontSize: '0.8rem' }}
                              >
                                <span className="fw-semibold text-dark ta-tabular">
                                  {occInRoom} / {roomBeds.length} Beds Occupied
                                </span>
                                <span className="text-muted ta-tabular">
                                  {availInRoom} available
                                </span>
                              </div>
                              <div className="d-flex gap-1">
                                {roomBeds.map((bed) => {
                                  const st = STATUS_STYLES[bed.status] || STATUS_STYLES[BED_STATUS.AVAILABLE];
                                  return (
                                    <div
                                      key={`seg-${bed.id}`}
                                      title={`Bed ${bed.bedNumber}: ${bed.status}`}
                                      style={{
                                        flex: 1,
                                        height: '5px',
                                        borderRadius: '9999px',
                                        backgroundColor: st.dot,
                                      }}
                                    />
                                  );
                                })}
                              </div>
                            </div>

                            {/* Clean Bed List */}
                            <div className="d-flex flex-column gap-2">
                              {roomBeds.map((bed) => {
                                const st = STATUS_STYLES[bed.status] || STATUS_STYLES[BED_STATUS.AVAILABLE];
                                const student = bed.studentId ? studentsMap[bed.studentId] : null;
                                const statusLabel = student
                                  ? `Occupied – ${student.name}`
                                  : bed.status;

                                return (
                                  <button
                                    key={bed.id}
                                    type="button"
                                    onClick={canAllocateBeds ? () => onSelectBed(bed, room) : undefined}
                                    className="w-100 text-start px-3 py-2 rounded-3 d-flex align-items-center justify-content-between gap-2"
                                    style={{
                                      backgroundColor: '#f8fafc',
                                      border: '1px solid #eef0f4',
                                      cursor: canAllocateBeds ? 'pointer' : 'default',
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
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Card Footer Actions */}
                          {(canAllocateBeds || canManageRooms) && (
                            <div className="pt-2 border-top">
                              <div className="row g-2">
                                {canAllocateBeds && (
                                  <>
                                    <div className={availInRoom > 0 ? 'col-6' : 'col-12'}>
                                      <button
                                        type="button"
                                        disabled={!primaryBed}
                                        onClick={() => primaryBed && onSelectBed(primaryBed, room)}
                                        className="btn btn-ta-outline btn-sm w-100 d-inline-flex align-items-center justify-content-center gap-1 text-nowrap"
                                        style={{ minHeight: '36px' }}
                                      >
                                        <Eye size={14} /> View Details
                                      </button>
                                    </div>
                                    {availInRoom > 0 && (
                                      <div className="col-6">
                                        <button
                                          type="button"
                                          onClick={() => onAllocateRoom(room)}
                                          className="btn btn-ta-primary btn-sm w-100 d-inline-flex align-items-center justify-content-center gap-1 text-nowrap"
                                          style={{ minHeight: '36px' }}
                                        >
                                          <UserPlus size={14} /> Allocate Bed
                                        </button>
                                      </div>
                                    )}
                                  </>
                                )}
                                {canManageRooms && (
                                  <>
                                    <div className="col-6">
                                      <button
                                        type="button"
                                        onClick={() => onEditRoom?.(room)}
                                        className="btn btn-ta-outline btn-sm w-100 d-inline-flex align-items-center justify-content-center gap-1 text-nowrap"
                                        style={{ minHeight: '36px' }}
                                      >
                                        <Pencil size={13} /> Edit
                                      </button>
                                    </div>
                                    <div className="col-6">
                                      <button
                                        type="button"
                                        onClick={() => onDeleteRoom?.(room)}
                                        title={occInRoom > 0 ? 'Cannot delete room with occupied beds' : 'Delete room'}
                                        className={`btn btn-ta-outline btn-sm w-100 text-danger d-inline-flex align-items-center justify-content-center gap-1 text-nowrap ${
                                          occInRoom > 0 ? 'opacity-50' : ''
                                        }`}
                                        style={{ minHeight: '36px' }}
                                      >
                                        <Trash2 size={13} /> Delete
                                      </button>
                                    </div>
                                  </>
                                )}
                              </div>
                            </div>
                          )}
                        </article>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
