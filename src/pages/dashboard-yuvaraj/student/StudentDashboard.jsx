import React, { useState } from 'react';
import {
  AlertCircle,
  UtensilsCrossed,
  CreditCard,
  BedDouble,
  Bell,
  CalendarDays,
} from 'lucide-react';
import DashboardLayout from '../shared/DashboardLayout';
import StatCard from '../shared/StatCard';
import { ROLES } from '../shared/navigationConfig';
import useDashboardData from '../shared/useDashboardData';
import StudentComplaintsCard from './components/StudentComplaintsCard';
import StudentNotificationsCard from './components/StudentNotificationsCard';
import './StudentDashboard.css';

const STUDENT_NOTIFICATIONS = [
  { id: 1, title: 'Fee reminder: Check pending dues in Fee Management', time: '1 hour ago' },
  { id: 2, title: 'Daily hostel food menu updated', time: 'Today' },
];

export default function StudentDashboard({
  embedded = false,
  onNavigate,
  studentName = 'Rahul Verma',
}) {
  const [activeNav, setActiveNav] = useState('dashboard');
  const live = useDashboardData(studentName);
  const { studentProfile } = live;

  const todayLabel = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  const handleNavigate = (target, mappedTarget) => {
    if (onNavigate) {
      onNavigate(mappedTarget || target);
    } else {
      setActiveNav(target);
    }
  };

  const content = (
    <div className="d-flex flex-column gap-4">
      {/* Welcome Banner */}
      <section className="ta-card p-3 p-sm-4" aria-label="Student Welcome Summary">
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
          <div>
            <span className="ta-pill ta-pill-brand mb-2">Student Resident</span>
            <h2 className="h5 fw-bold text-dark mb-1">Welcome back, {studentName}</h2>
            <p className="text-muted small mb-0">
              Room {studentProfile.roomNumber} | {studentProfile.blockName} | {studentProfile.floorLabel} | Bed {studentProfile.bedNumber}
            </p>
          </div>
          <div className="d-inline-flex align-items-center gap-2 px-3 py-2 rounded-3 bg-light border small text-dark">
            <CalendarDays size={15} className="text-muted" />
            <span>{todayLabel}</span>
          </div>
        </div>
      </section>

      {/* Row 1: 4 Personal Overview Cards */}
      <section className="row g-3" aria-label="My Hostel Overview">
        <div className="col-6 col-md-3">
          <StatCard
            label="My Room Number"
            value={studentProfile.roomNumber}
            trend={studentProfile.blockName}
            tone="blue"
            onClick={() => handleNavigate('rooms', 'room-bed-management')}
          />
        </div>
        <div className="col-6 col-md-3">
          <StatCard
            label="My Bed Number"
            value={`Bed ${studentProfile.bedNumber}`}
            trend={studentProfile.floorLabel}
            tone="green"
            onClick={() => handleNavigate('rooms', 'room-bed-management')}
          />
        </div>
        <div className="col-6 col-md-3">
          <StatCard
            label="Pending Fee Due"
            value={`₹${studentProfile.feeBalance.toLocaleString('en-IN')}`}
            trend={studentProfile.feeBalance > 0 ? 'payment due' : 'all paid'}
            tone={studentProfile.feeBalance > 0 ? 'orange' : 'green'}
            onClick={() => handleNavigate('fees', 'fee-management')}
          />
        </div>
        <div className="col-6 col-md-3">
          <StatCard
            label="My Complaints"
            value={studentProfile.complaintsCount}
            trend={`${studentProfile.pendingComplaintsCount} open`}
            tone={studentProfile.pendingComplaintsCount > 0 ? 'orange' : 'green'}
            onClick={() => handleNavigate('complaints', 'complaint-management')}
          />
        </div>
      </section>

      {/* Row 2: Student Quick Actions */}
      <section className="ta-card p-3 p-sm-4" aria-label="Student Quick Actions">
        <div className="mb-3">
          <h2 className="h6 fw-semibold mb-0 text-dark">Quick Actions</h2>
          <p className="text-muted small mb-0">Access your hostel services in one tap.</p>
        </div>
        <div className="row g-2">
          <div className="col-6 col-sm-4 col-lg">
            <button
              type="button"
              onClick={() => handleNavigate('complaints', 'complaint-management')}
              className="btn btn-sm btn-ta-primary w-100 d-inline-flex align-items-center justify-content-center gap-1 py-2"
            >
              <AlertCircle size={14} /> Submit Complaint
            </button>
          </div>
          <div className="col-6 col-sm-4 col-lg">
            <button
              type="button"
              onClick={() => handleNavigate('food', 'food-management')}
              className="btn btn-sm btn-ta-outline w-100 d-inline-flex align-items-center justify-content-center gap-1 py-2"
            >
              <UtensilsCrossed size={14} /> View Food Menu
            </button>
          </div>
          <div className="col-6 col-sm-4 col-lg">
            <button
              type="button"
              onClick={() => handleNavigate('fees', 'fee-management')}
              className="btn btn-sm btn-ta-outline w-100 d-inline-flex align-items-center justify-content-center gap-1 py-2"
            >
              <CreditCard size={14} /> View Fee Details
            </button>
          </div>
          <div className="col-6 col-sm-6 col-lg">
            <button
              type="button"
              onClick={() => handleNavigate('rooms', 'room-bed-management')}
              className="btn btn-sm btn-ta-outline w-100 d-inline-flex align-items-center justify-content-center gap-1 py-2"
            >
              <BedDouble size={14} /> Room Details
            </button>
          </div>
          <div className="col-12 col-sm-6 col-lg">
            <button
              type="button"
              onClick={() => handleNavigate('notifications', 'notifications')}
              className="btn btn-sm btn-ta-outline w-100 d-inline-flex align-items-center justify-content-center gap-1 py-2"
            >
              <Bell size={14} /> Notifications
            </button>
          </div>
        </div>
      </section>

      {/* Row 3: Today's Food Menu (All 4 Meal Slots) */}
      <section className="ta-card p-3 p-sm-4" aria-label="Today's Food Menu">
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
          <div>
            <h2 className="h6 fw-semibold mb-0 text-dark">Today&apos;s Food Menu</h2>
            <p className="text-muted small mb-0">Check hostel meals, timings, and publication status.</p>
          </div>
          <button
            type="button"
            onClick={() => handleNavigate('food', 'food-management')}
            className="btn btn-sm btn-ta-outline"
          >
            Full Menu
          </button>
        </div>

        <div className="row g-3">
          {live.todayMeals.map((meal) => (
            <div key={meal.id} className="col-12 col-md-6">
              <div className="p-3 rounded-3 border bg-white h-100 d-flex flex-column justify-content-between gap-2">
                <div className="d-flex align-items-start justify-content-between gap-2">
                  <div>
                    <div className="fw-semibold text-dark">{meal.name}</div>
                    <div className="text-muted" style={{ fontSize: '0.75rem' }}>
                      {meal.timeRange}
                    </div>
                  </div>
                  <span
                    className={`ta-pill ${
                      meal.status === 'Published' ? 'ta-pill-success' : 'ta-pill-warning'
                    }`}
                  >
                    {meal.status}
                  </span>
                </div>
                <div className="small text-dark">
                  {meal.status === 'Published' && meal.items.length > 0
                    ? meal.items.join(', ')
                    : 'Menu not published yet for this slot.'}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Row 4: My Complaints & Recent Notifications */}
      <div className="row g-4 align-items-stretch">
        <div className="col-12 col-lg-6">
          <StudentComplaintsCard />
        </div>
        <div className="col-12 col-lg-6">
          <StudentNotificationsCard />
        </div>
      </div>
    </div>
  );

  if (embedded) {
    return content;
  }

  return (
    <DashboardLayout
      role={ROLES.STUDENT}
      activeItem={activeNav}
      onSelectItem={setActiveNav}
      headerTitle={`Welcome, ${studentName}`}
      headerSubtitle="Hostel Management System"
      userName={studentName}
      userRoleLabel="Student | B.Tech CSE"
      avatarInitial={studentName.charAt(0).toUpperCase()}
      notificationCount={STUDENT_NOTIFICATIONS.length}
      notifications={STUDENT_NOTIFICATIONS}
    >
      {content}
    </DashboardLayout>
  );
}
