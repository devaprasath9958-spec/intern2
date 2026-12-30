import React, { useState } from 'react';
import { UserPlus, BedDouble, CreditCard, AlertCircle } from 'lucide-react';
import DashboardLayout from '../shared/DashboardLayout';
import StatCard from '../shared/StatCard';
import { ROLES } from '../shared/navigationConfig';
import useDashboardData from '../shared/useDashboardData';
import FeeOverviewCard from './components/FeeOverviewCard';
import MonthlyExpensesCard from './components/MonthlyExpensesCard';
import PendingComplaintsCard from './components/PendingComplaintsCard';
import FoodOverviewCard from './components/FoodOverviewCard';
import './AdminDashboard.css';

const ADMIN_NOTIFICATIONS = [
  { id: 1, title: 'Pending hostel complaints need review', time: '15 mins ago' },
  { id: 2, title: 'Monthly fee collection summary updated', time: '2 hours ago' },
];

export default function AdminDashboard({ embedded = false, onNavigate }) {
  const [activeNav, setActiveNav] = useState('dashboard');
  const live = useDashboardData();

  const handleNavigate = (target, mappedTarget) => {
    if (onNavigate) {
      onNavigate(mappedTarget || target);
    } else {
      setActiveNav(target);
    }
  };

  const occupancyPct =
    live.totalBeds > 0 ? Math.round((live.occupiedBeds / live.totalBeds) * 100) : 0;

  const content = (
    <div className="d-flex flex-column gap-4">
      {/* Row 1: 8 Administrative Overview Statistics (2 rows of 4 on desktop, 2x4 on mobile) */}
      <section className="row g-3" aria-label="Admin Overview Statistics">
        <div className="col-6 col-md-3">
          <StatCard
            label="Total Students"
            value={live.totalStudents}
            trend="enrolled"
            tone="blue"
            onClick={() => handleNavigate('students', 'student-management')}
          />
        </div>
        <div className="col-6 col-md-3">
          <StatCard
            label="Total Rooms"
            value={live.totalRooms}
            trend="configured"
            tone="blue"
            onClick={() => handleNavigate('rooms', 'room-bed-management')}
          />
        </div>
        <div className="col-6 col-md-3">
          <StatCard
            label="Occupied Beds"
            value={live.occupiedBeds}
            trend={`${occupancyPct}% full`}
            tone="orange"
            onClick={() => handleNavigate('rooms', 'room-bed-management')}
          />
        </div>
        <div className="col-6 col-md-3">
          <StatCard
            label="Available Beds"
            value={live.availableBeds}
            trend="ready"
            tone="green"
            onClick={() => handleNavigate('rooms', 'room-bed-management')}
          />
        </div>
        <div className="col-6 col-md-3">
          <StatCard
            label="Fee Collection"
            value={`₹${live.totalFeeCollected.toLocaleString('en-IN')}`}
            trend={`${live.feePct}% collected`}
            tone="green"
            onClick={() => handleNavigate('fees', 'fee-management')}
          />
        </div>
        <div className="col-6 col-md-3">
          <StatCard
            label="Pending Fees"
            value={`₹${live.totalFeePending.toLocaleString('en-IN')}`}
            trend="outstanding"
            tone="orange"
            onClick={() => handleNavigate('fees', 'fee-management')}
          />
        </div>
        <div className="col-6 col-md-3">
          <StatCard
            label="Pending Complaints"
            value={live.pendingComplaints}
            trend="needs attention"
            tone="orange"
            onClick={() => handleNavigate('complaints', 'complaint-management')}
          />
        </div>
        <div className="col-6 col-md-3">
          <StatCard
            label="Active Visitors"
            value={live.checkedInVisitors}
            trend={`${live.pendingVisitors} pending`}
            tone="blue"
            onClick={() => handleNavigate('visitors', 'visitor-management')}
          />
        </div>
      </section>

      {/* Row 2: Quick Actions */}
      <section className="ta-card p-3 p-sm-4" aria-label="Quick Actions">
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
          <div>
            <h2 className="h6 fw-semibold mb-0 text-dark">Quick Actions</h2>
            <p className="text-muted small mb-0">Jump directly to common administrative tasks.</p>
          </div>
        </div>
        <div className="row g-3">
          <div className="col-6 col-md-3">
            <button
              type="button"
              onClick={() => handleNavigate('students', 'student-management')}
              className="btn btn-ta-primary w-100 d-inline-flex align-items-center justify-content-center gap-2 py-2"
              style={{ minHeight: '42px' }}
            >
              <UserPlus size={16} />
              <span>Add Student</span>
            </button>
          </div>
          <div className="col-6 col-md-3">
            <button
              type="button"
              onClick={() => handleNavigate('rooms', 'room-bed-management')}
              className="btn btn-ta-outline w-100 d-inline-flex align-items-center justify-content-center gap-2 py-2"
              style={{ minHeight: '42px' }}
            >
              <BedDouble size={16} />
              <span>Allocate Room</span>
            </button>
          </div>
          <div className="col-6 col-md-3">
            <button
              type="button"
              onClick={() => handleNavigate('fees', 'fee-management')}
              className="btn btn-ta-outline w-100 d-inline-flex align-items-center justify-content-center gap-2 py-2"
              style={{ minHeight: '42px' }}
            >
              <CreditCard size={16} />
              <span>Record Payment</span>
            </button>
          </div>
          <div className="col-6 col-md-3">
            <button
              type="button"
              onClick={() => handleNavigate('complaints', 'complaint-management')}
              className="btn btn-ta-outline w-100 d-inline-flex align-items-center justify-content-center gap-2 py-2"
              style={{ minHeight: '42px' }}
            >
              <AlertCircle size={16} />
              <span>Review Complaints</span>
            </button>
          </div>
        </div>
      </section>

      {/* Row 3: Fee Overview & Monthly Expenses */}
      <div className="row g-4 align-items-stretch">
        <div className="col-12 col-lg-5">
          <FeeOverviewCard
            collected={live.totalFeeCollected}
            pending={live.totalFeePending}
            percentage={live.feePct}
            onViewDetails={() => handleNavigate('fees', 'fee-management')}
          />
        </div>
        <div className="col-12 col-lg-7">
          <MonthlyExpensesCard
            onViewDetails={() => handleNavigate('expenses', 'expense-management')}
          />
        </div>
      </div>

      {/* Row 4: Pending Complaints & Food Management Overview */}
      <div className="row g-4 align-items-stretch">
        <div className="col-12 col-lg-5">
          <PendingComplaintsCard
            count={live.pendingComplaints}
            status={live.pendingComplaints > 0 ? 'Needs Attention' : 'All Clear'}
            onViewComplaints={() => handleNavigate('complaints', 'complaint-management')}
          />
        </div>
        <div className="col-12 col-lg-7">
          <FoodOverviewCard />
        </div>
      </div>

      {/* Row 5: Room Occupancy Summary & Recent Hostel Activities */}
      <div className="row g-4 align-items-stretch">
        <div className="col-12 col-lg-5">
          <section className="ta-card h-100 d-flex flex-column justify-content-between" aria-label="Room Occupancy Overview">
            <div className="d-flex align-items-center justify-content-between mb-3">
              <div>
                <h2 className="h6 fw-semibold mb-0 text-dark">Room Occupancy Overview</h2>
                <p className="text-muted small mb-0">Live bed capacity across hostel blocks.</p>
              </div>
              <button
                type="button"
                onClick={() => handleNavigate('rooms', 'room-bed-management')}
                className="btn btn-sm btn-ta-outline"
              >
                Manage
              </button>
            </div>

            <div className="p-3 rounded-3 border bg-light mb-3">
              <div className="d-flex justify-content-between align-items-baseline mb-2">
                <span className="fs-3 fw-bold text-dark ta-tabular">{occupancyPct}%</span>
                <span className="text-muted small ta-tabular">
                  {live.occupiedBeds} / {live.totalBeds} beds occupied
                </span>
              </div>
              <div className="progress" style={{ height: '8px', backgroundColor: '#e2e8f0' }}>
                <div
                  className="progress-bar"
                  role="progressbar"
                  style={{ width: `${occupancyPct}%`, backgroundColor: '#1662e8' }}
                  aria-valuenow={occupancyPct}
                  aria-valuemin={0}
                  aria-valuemax={100}
                />
              </div>
            </div>

            <div className="d-flex justify-content-between text-muted small">
              <span>Total Rooms: <strong className="text-dark">{live.totalRooms}</strong></span>
              <span>Available Beds: <strong className="text-success">{live.availableBeds}</strong></span>
            </div>
          </section>
        </div>

        <div className="col-12 col-lg-7">
          <section className="ta-card h-100" aria-label="Recent Hostel Activities">
            <div className="mb-3">
              <h2 className="h6 fw-semibold mb-0 text-dark">Recent Hostel Activities</h2>
              <p className="text-muted small mb-0">Latest updates across rooms and food operations.</p>
            </div>

            {live.recentActivities.length === 0 ? (
              <p className="text-muted small text-center py-4 mb-0">No recent activities recorded.</p>
            ) : (
              <div className="d-flex flex-column">
                {live.recentActivities.map((act, idx) => (
                  <div
                    key={act.id}
                    className={`d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-2 py-2 ${
                      idx < live.recentActivities.length - 1 ? 'border-bottom' : ''
                    }`}
                  >
                    <span className="small text-dark">{act.title}</span>
                    <div className="d-flex align-items-center gap-3 flex-shrink-0">
                      <span className="ta-pill ta-pill-neutral">{act.status}</span>
                      <span className="text-muted ta-tabular" style={{ fontSize: '0.75rem' }}>
                        {act.time}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );

  if (embedded) {
    return content;
  }

  return (
    <DashboardLayout
      role={ROLES.ADMIN}
      activeItem={activeNav}
      onSelectItem={setActiveNav}
      headerTitle="Dashboard"
      headerSubtitle="Hostel Management System"
      userName="Arjun Mehta"
      userRoleLabel="Administrator"
      avatarInitial="A"
      notificationCount={ADMIN_NOTIFICATIONS.length}
      notifications={ADMIN_NOTIFICATIONS}
    >
      {content}
    </DashboardLayout>
  );
}
