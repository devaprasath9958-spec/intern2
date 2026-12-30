import React from 'react';
import {
  BedDouble,
  Building2,
  Layers,
  CalendarDays,
  IndianRupee,
  CheckCircle2,
  Users,
  ShieldCheck,
  Phone,
} from 'lucide-react';
import { BED_STATUS } from '../data/roomBedData';

const BLOCK_WARDENS = {
  'blk-a': {
    name: 'Arjun Mehta',
    phone: '+91 98400 11223',
    office: 'Block A • Ground Floor Warden Office',
  },
  'blk-b': {
    name: 'Suresh Kumar',
    phone: '+91 98400 44556',
    office: 'Block B • Ground Floor Lobby',
  },
};

function formatDisplayDate(isoDate) {
  if (!isoDate) return '01-08-2026';
  const parts = String(isoDate).split('-');
  if (parts.length === 3 && parts[0].length === 4) {
    return `${parts[2]}-${parts[1]}-${parts[0]}`;
  }
  return isoDate;
}

export default function StudentRoomView({
  currentUser,
  students,
  beds,
  roomsMap,
  buildingsMap,
  floorsMap,
}) {
  const matchedStudent =
    students.find(
      (s) =>
        (currentUser?.studentCode &&
          s.studentCode.toLowerCase() === currentUser.studentCode.toLowerCase()) ||
        (currentUser?.name && s.name.toLowerCase() === currentUser.name.toLowerCase())
    ) || null;

  const allocatedBed = matchedStudent
    ? beds.find((b) => b.status === BED_STATUS.OCCUPIED && b.studentId === matchedStudent.id)
    : null;

  const room = allocatedBed ? roomsMap[allocatedBed.roomId] : null;
  const building = room ? buildingsMap[room.buildingId] : null;
  const floor = room ? floorsMap[room.floorId] : null;

  const roomBeds = room ? beds.filter((b) => b.roomId === room.id) : [];

  const roommates = room
    ? roomBeds
        .filter(
          (b) =>
            b.status === BED_STATUS.OCCUPIED &&
            b.studentId &&
            b.studentId !== matchedStudent?.id
        )
        .map((b) => {
          const stu = students.find((s) => s.id === b.studentId);
          return stu ? { id: stu.id, name: stu.name, course: stu.course, bedNumber: b.bedNumber } : null;
        })
        .filter(Boolean)
    : [];

  if (!allocatedBed || !room) {
    return (
      <section className="ta-card text-center py-5" aria-label="My Room Allocation">
        <div
          className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
          style={{ width: '56px', height: '56px', backgroundColor: 'var(--ta-brand-soft)', color: 'var(--ta-brand)' }}
        >
          <BedDouble size={26} />
        </div>
        <h2 className="h5 fw-bold text-dark mb-2">
          No Room Allocated Yet{currentUser?.name ? ` for ${currentUser.name}` : ''}
        </h2>
        <p className="text-muted small mb-0 mx-auto" style={{ maxWidth: '440px' }}>
          You do not have an active room or bed assignment right now. Please contact your Hostel Warden to allocate a room.
        </p>
      </section>
    );
  }

  const infoTiles = [
    {
      label: 'Room Number',
      value: `Room ${room.roomNumber}`,
      sub: room.roomType,
      dotColor: '#1662e8',
    },
    {
      label: 'Block / Building',
      value: building?.name || 'Block A',
      sub: 'College Hostel Wing',
      dotColor: '#1662e8',
    },
    {
      label: 'Floor & Bed',
      value: `${floor?.label || 'Floor 1'} • Bed ${allocatedBed.bedNumber}`,
      sub: `Capacity: ${room.capacity} beds`,
      dotColor: '#16a34a',
    },
    {
      label: 'Monthly Hostel Fee',
      value: `₹${Number(room.monthlyRent).toLocaleString('en-IN')}`,
      sub: `Since ${formatDisplayDate(allocatedBed.startDate || '2026-08-01')}`,
      dotColor: '#f59e0b',
    },
  ];

  return (
    <div className="d-flex flex-column gap-4">
      {/* Allocation Summary Banner */}
      <section className="ta-card" aria-label="Allocated Room Summary">
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
          <div className="d-flex align-items-center gap-3">
            <div
              className="d-inline-flex align-items-center justify-content-center rounded-3 flex-shrink-0"
              style={{ width: '44px', height: '44px', backgroundColor: 'var(--ta-brand-soft)', color: 'var(--ta-brand)' }}
            >
              <CheckCircle2 size={22} />
            </div>
            <div>
              <div className="d-flex align-items-center gap-2 mb-1">
                <span className="ta-pill ta-pill-green">Active Room Allocation</span>
              </div>
              <h2 className="h6 fw-bold mb-0 text-dark">
                Room {room.roomNumber} &bull; Bed {allocatedBed.bedNumber} — {matchedStudent?.name}
              </h2>
              <p className="text-muted small mb-0">
                {matchedStudent?.studentCode} &bull; {matchedStudent?.course}
              </p>
            </div>
          </div>

          <div className="d-inline-flex align-items-center gap-2 px-3 py-2 rounded-3 bg-light border small fw-medium text-dark">
            <CalendarDays size={15} className="text-muted" />
            <span>Since {formatDisplayDate(allocatedBed.startDate || '2026-08-01')}</span>
          </div>
        </div>
      </section>

      {/* 4 Key Location & Room Tiles */}
      <section className="row g-3" aria-label="Allocated Room Details">
        {infoTiles.map((tile) => (
          <div key={tile.label} className="col-6 col-lg-3">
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
                    backgroundColor: tile.dotColor,
                    display: 'inline-block',
                    flexShrink: 0,
                  }}
                />
                <span className="text-truncate">{tile.label}</span>
              </div>
              <div className="fs-5 fw-bold text-dark ta-tabular">{tile.value}</div>
              <div className="text-muted" style={{ fontSize: '0.74rem' }}>
                {tile.sub}
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Room Bed Layout + Facilities + Roommates */}
      <div className="row g-4">
        <div className="col-12 col-lg-6 d-flex flex-column gap-4">
          <section className="ta-card" aria-label="My Bed Position">
            <h3 className="h6 fw-semibold text-dark mb-1">Room {room.roomNumber} Bed Layout</h3>
            <p className="text-muted small mb-3">Your assigned bed is highlighted in blue</p>
            <div className="d-flex flex-wrap gap-2">
              {roomBeds.map((b) => {
                const isMine = b.id === allocatedBed.id;
                const isOcc = b.status === BED_STATUS.OCCUPIED;
                return (
                  <div
                    key={b.id}
                    className="px-3 py-2 rounded-3 fw-semibold small d-inline-flex align-items-center gap-2"
                    style={{
                      backgroundColor: isMine ? '#1662e8' : isOcc ? '#eff4ff' : '#ecfdf3',
                      color: isMine ? '#ffffff' : isOcc ? '#1662e8' : '#15803d',
                      border: `1px solid ${isMine ? '#1152c7' : isOcc ? '#b2ccff' : '#86efac'}`,
                    }}
                  >
                    <BedDouble size={15} />
                    <span>
                      Bed {b.bedNumber} {isMine ? '(Your Bed)' : isOcc ? '(Occupied)' : '(Open)'}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="ta-card" aria-label="Room Facilities">
            <h3 className="h6 fw-semibold text-dark mb-1">Room Facilities</h3>
            <p className="text-muted small mb-3">Included amenities in Room {room.roomNumber}</p>
            <div className="d-flex flex-wrap gap-2">
              {(room.facilities || []).length === 0 ? (
                <span className="text-muted small">Standard hostel amenities</span>
              ) : (
                room.facilities.map((fac) => (
                  <span
                    key={fac}
                    className="px-3 py-1 rounded-pill small fw-semibold"
                    style={{
                      backgroundColor: 'var(--ta-brand-soft)',
                      color: 'var(--ta-brand)',
                      border: '1px solid #d1e0ff',
                    }}
                  >
                    {fac}
                  </span>
                ))
              )}
            </div>
          </section>
        </div>

        <div className="col-12 col-lg-6 d-flex flex-column gap-4">
          <section className="ta-card flex-grow-1" aria-label="Roommates">
            <div className="d-flex align-items-center justify-content-between mb-3">
              <div>
                <h3 className="h6 fw-semibold text-dark mb-0">Roommates</h3>
                <p className="text-muted small mb-0">Other residents in Room {room.roomNumber}</p>
              </div>
              <span className="badge rounded-pill text-bg-light border text-muted d-inline-flex align-items-center gap-1">
                <Users size={12} /> {roommates.length}
              </span>
            </div>

            {roommates.length === 0 ? (
              <p className="text-muted small mb-0">No other roommates currently assigned to this room.</p>
            ) : (
              <div className="d-flex flex-column gap-2">
                {roommates.map((rm) => (
                  <div
                    key={rm.id}
                    className="d-flex align-items-center justify-content-between p-2 px-3 rounded-3 border bg-light"
                  >
                    <div>
                      <div className="small fw-semibold text-dark">{rm.name}</div>
                      <div className="text-muted" style={{ fontSize: '0.74rem' }}>
                        {rm.course}
                      </div>
                    </div>
                    <span className="badge rounded-pill text-bg-primary">Bed {rm.bedNumber}</span>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="ta-card py-3" style={{ backgroundColor: '#fafbfc' }} aria-label="Block Warden Support">
            {(() => {
              const warden = BLOCK_WARDENS[room.buildingId] || {
                name: 'Arjun Mehta',
                phone: '+91 98400 11223',
                office: 'Hostel Warden Office',
              };
              return (
                <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
                  <div className="d-flex align-items-center gap-2">
                    <span
                      className="d-inline-flex align-items-center justify-content-center rounded-2 flex-shrink-0"
                      style={{ width: '32px', height: '32px', backgroundColor: '#eff4ff', color: '#1662e8' }}
                    >
                      <ShieldCheck size={16} />
                    </span>
                    <div>
                      <div className="small fw-semibold text-dark">
                        Block Warden: {warden.name}
                      </div>
                      <div className="text-muted" style={{ fontSize: '0.74rem' }}>
                        {warden.office}
                      </div>
                    </div>
                  </div>
                  <span className="badge rounded-pill text-bg-light border text-dark d-inline-flex align-items-center gap-1 px-2 py-1">
                    <Phone size={12} className="text-primary" />
                    <span>{warden.phone}</span>
                  </span>
                </div>
              );
            })()}
          </section>
        </div>
      </div>
    </div>
  );
}
