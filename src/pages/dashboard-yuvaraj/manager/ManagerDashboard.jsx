import React, { useState } from 'react';
import {
  Users,
  BedDouble,
  AlertCircle,
  UtensilsCrossed,
  UserCheck,
  Bell,
} from 'lucide-react';
import DashboardLayout from '../shared/DashboardLayout';
import StatCard from '../shared/StatCard';
import { ROLES } from '../shared/navigationConfig';
import useDashboardData from '../shared/useDashboardData';
import OperationsOverview from './components/OperationsOverview';
import DailyTrackingCards from './components/DailyTrackingCards';
import './ManagerDashboard.css';

const MANAGER_NOTIFICATIONS = [
  { id: 1, title: 'New student check-in: Karan Verma (A-204)', time: '10 mins ago' },
  { id: 2, title: 'Pending complaints awaiting manager review', time: '1 hour ago' },
  { id: 3, title: 'Visitor Suresh Verma checked in at Gate 1', time: '2 hours ago' },
];

const NAV_MAP = {
  students: 'student-management',
  rooms: 'room-bed-management',
  fees: 'fee-management',
  complaints: 'complaint-management',
  visitors: 'visitor-management',
  food: 'food-management',
  notifications: 'notifications',
};

export default function ManagerDashboard({ embedded = false, onNavigate }) {
  const [activeNav, setActiveNav] = useState('dashboard');
  const live = useDashboardData();

  const handleNavigate = (target) => {
    if (onNavigate) {
      onNavigate(NAV_MAP[target] || target);
    } else {
      setActiveNav(target);
    }
  };

  const content = (
    <div className="d-flex flex-column gap-4">
      {/* Row 1: 8 Operational Statistics */}
      <section className="row g-3" aria-label="Manager Operational Statistics">
        <div className="col-6 col-md-3">
          <StatCard
            label="Total Students"
            value={live.totalStudents}
            trend="in hostel"
            tone="blue"
            onClick={() => handleNavigate('students')}
          />
        </div>
        <div className="col-6 col-md-3">
          <StatCard
            label="Available Beds"
            value={live.availableBeds}
            trend="ready to assign"
            tone="green"
            onClick={() => handleNavigate('rooms')}
          />
        </div>
        <div className="col-6 col-md-3">
          <StatCard
            label="Occupied Beds"
            value={live.occupiedBeds}
            trend={`of ${live.totalBeds} beds`}
            tone="blue"
            onClick={() => handleNavigate('rooms')}
          />
        </div>
        <div className="col-6 col-md-3">
          <StatCard
            label="Pending Complaints"
            value={live.pendingComplaints}
            trend="needs review"
            tone="orange"
            onClick={() => handleNavigate('complaints')}
          />
        </div>
        <div className="col-6 col-md-3">
          <StatCard
            label="Today's Check-ins"
            value={live.checkedInVisitors || 14}
            trend="active today"
            tone="green"
            onClick={() => handleNavigate('visitors')}
          />
        </div>
        <div className="col-6 col-md-3">
          <StatCard
            label="Pending Visitors"
            value={live.pendingVisitors}
            trend="awaiting gate pass"
            tone="orange"
            onClick={() => handleNavigate('visitors')}
          />
        </div>
        <div className="col-6 col-md-3">
          <StatCard
            label="Today's Food Menu"
            value={`${live.publishedMealsCount}/${live.todayMeals.length}`}
            trend="meals published"
            tone="green"
            onClick={() => handleNavigate('food')}
          />
        </div>
        <div className="col-6 col-md-3">
          <StatCard
            label="In-Progress Issues"
            value={live.inProgressComplaints}
            trend="active complaints"
            tone="blue"
            onClick={() => handleNavigate('complaints')}
          />
        </div>
      </section>

      {/* Row 2: Quick Actions */}
      <section className="ta-card p-3 p-sm-4" aria-label="Manager Quick Actions">
        <div className="mb-3">
          <h2 className="h6 fw-semibold mb-0 text-dark">Quick Actions</h2>
          <p className="text-muted small mb-0">Daily operational shortcuts for hostel management.</p>
        </div>
        <div className="row g-2">
          <div className="col-6 col-sm-4 col-lg-2">
            <button
              type="button"
              onClick={() => handleNavigate('students')}
              className="btn btn-sm btn-ta-outline w-100 d-inline-flex align-items-center justify-content-center gap-1 py-2"
            >
              <Users size={14} /> Manage Students
            </button>
          </div>
          <div className="col-6 col-sm-4 col-lg-2">
            <button
              type="button"
              onClick={() => handleNavigate('rooms')}
              className="btn btn-sm btn-ta-primary w-100 d-inline-flex align-items-center justify-content-center gap-1 py-2"
            >
              <BedDouble size={14} /> Manage Rooms
            </button>
          </div>
          <div className="col-6 col-sm-4 col-lg-2">
            <button
              type="button"
              onClick={() => handleNavigate('complaints')}
              className="btn btn-sm btn-ta-outline w-100 d-inline-flex align-items-center justify-content-center gap-1 py-2"
            >
              <AlertCircle size={14} /> Complaints
            </button>
          </div>
          <div className="col-6 col-sm-4 col-lg-2">
            <button
              type="button"
              onClick={() => handleNavigate('food')}
              className="btn btn-sm btn-ta-outline w-100 d-inline-flex align-items-center justify-content-center gap-1 py-2"
            >
              <UtensilsCrossed size={14} /> Manage Food
            </button>
          </div>
          <div className="col-6 col-sm-4 col-lg-2">
            <button
              type="button"
              onClick={() => handleNavigate('visitors')}
              className="btn btn-sm btn-ta-outline w-100 d-inline-flex align-items-center justify-content-center gap-1 py-2"
            >
              <UserCheck size={14} /> Visitors
            </button>
          </div>
          <div className="col-6 col-sm-4 col-lg-2">
            <button
              type="button"
              onClick={() => handleNavigate('notifications')}
              className="btn btn-sm btn-ta-outline w-100 d-inline-flex align-items-center justify-content-center gap-1 py-2"
            >
              <Bell size={14} /> Notifications
            </button>
          </div>
        </div>
      </section>

      {/* Row 3: Today's Meal Schedule & Recent Management Activities */}
      <div className="row g-4 align-items-stretch">
        <div className="col-12 col-lg-6">
          <section className="ta-card h-100" aria-label="Today's Meal Schedule">
            <div className="d-flex align-items-center justify-content-between mb-3">
              <div>
                <h2 className="h6 fw-semibold mb-0 text-dark">Today&apos;s Meal Schedule</h2>
                <p className="text-muted small mb-0">Live status from Food Management.</p>
              </div>
              <button
                type="button"
                onClick={() => handleNavigate('food')}
                className="btn btn-sm btn-ta-outline"
              >
                Open Menu
              </button>
            </div>
            <div className="d-flex flex-column gap-2">
              {live.todayMeals.map((meal) => (
                <div
                  key={meal.id}
                  className="p-2 px-3 rounded-3 border bg-white d-flex align-items-center justify-content-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="fw-semibold small text-dark">{meal.name}</div>
                    <div className="text-muted text-truncate" style={{ fontSize: '0.74rem' }}>
                      {meal.timeRange} | {meal.items.length > 0 ? meal.items.join(', ') : 'No items yet'}
                    </div>
                  </div>
                  <span
                    className={`ta-pill flex-shrink-0 ${
                      meal.status === 'Published' ? 'ta-pill-success' : 'ta-pill-warning'
                    }`}
                  >
                    {meal.status}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="col-12 col-lg-6">
          <section className="ta-card h-100" aria-label="Recent Management Activities">
            <div className="mb-3">
              <h2 className="h6 fw-semibold mb-0 text-dark">Recent Management Activities</h2>
              <p className="text-muted small mb-0">Latest room allocations and menu updates.</p>
            </div>
            {live.recentActivities.length === 0 ? (
              <p className="text-muted small text-center py-4 mb-0">No recent activities.</p>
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

      {/* Row 4: Operations Overview */}
      <OperationsOverview
        onViewStudents={() => handleNavigate('students')}
        onViewRooms={() => handleNavigate('rooms')}
      />

      {/* Row 5: Daily Tracking */}
      <DailyTrackingCards
        onViewFees={() => handleNavigate('fees')}
        onViewComplaints={() => handleNavigate('complaints')}
      />
    </div>
  );

  if (embedded) {
    return content;
  }

  return (
    <DashboardLayout
      role={ROLES.MANAGER}
      activeItem={activeNav}
      onSelectItem={setActiveNav}
      headerTitle="Dashboard"
      headerSubtitle="Hostel Operations"
      userName="Suresh Nair"
      userRoleLabel="Hostel Manager"
      avatarInitial="M"
      notificationCount={MANAGER_NOTIFICATIONS.length}
      notifications={MANAGER_NOTIFICATIONS}
    >
      {content}
    </DashboardLayout>
  );
}
