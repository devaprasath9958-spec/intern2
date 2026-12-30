import React from 'react';
import {
  LayoutGrid,
  Users,
  UserCog,
  BedDouble,
  CreditCard,
  Receipt,
  BarChart3,
  AlertCircle,
  UtensilsCrossed,
  UserCheck,
  Bell,
  Settings,
  X,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';

export const COMMON_NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutGrid },
  { id: 'student-management', label: 'Student Management', icon: Users },
  { id: 'manager-management', label: 'Manager Management', icon: UserCog },
  { id: 'room-bed-management', label: 'Room & Bed Management', icon: BedDouble },
  { id: 'fee-management', label: 'Fee Management', icon: CreditCard },
  { id: 'expense-management', label: 'Expense Management', icon: Receipt },
  { id: 'financial-reports', label: 'Financial Reports', icon: BarChart3 },
  { id: 'complaint-management', label: 'Complaint Management', icon: AlertCircle },
  { id: 'food-management', label: 'Food Management', icon: UtensilsCrossed },
  { id: 'visitor-management', label: 'Visitor Management', icon: UserCheck },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export const ALLOWED_MODULES_BY_ROLE = {
  ADMIN: [
    'dashboard',
    'student-management',
    'manager-management',
    'room-bed-management',
    'fee-management',
    'expense-management',
    'financial-reports',
    'complaint-management',
    'food-management',
    'visitor-management',
    'notifications',
    'settings',
  ],
  MANAGER: [
    'dashboard',
    'student-management',
    'room-bed-management',
    'fee-management',
    'expense-management',
    'complaint-management',
    'food-management',
    'visitor-management',
    'notifications',
    'settings',
  ],
  STUDENT: [
    'dashboard',
    'room-bed-management',
    'fee-management',
    'complaint-management',
    'food-management',
    'visitor-management',
    'notifications',
    'settings',
  ],
};

export default function Sidebar({
  userRole,
  activeNav,
  onSelectNav,
  isMobileOpen,
  isCollapsed,
  onToggleCollapse,
  onCloseMobile,
}) {
  const allowedSet = new Set(ALLOWED_MODULES_BY_ROLE[userRole] || ALLOWED_MODULES_BY_ROLE.STUDENT);
  const visibleItems = COMMON_NAV_ITEMS.filter((item) => allowedSet.has(item.id));

  return (
    <>
      {isMobileOpen && (
        <div
          className="ta-sidebar-backdrop d-lg-none"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="Main Navigation"
        className={`ta-sidebar ${isCollapsed ? 'collapsed' : ''} ${isMobileOpen ? 'mobile-open' : ''}`}
      >
        <div className="ta-sidebar-brand">
          {!isCollapsed ? (
            <>
              <div className="d-flex align-items-center gap-2">
                <div className="ta-brand-badge">
                  <UtensilsCrossed size={18} />
                </div>
                <span className="fs-5 fw-semibold text-dark" style={{ letterSpacing: '-0.02em' }}>
                  CodeSpark
                </span>
              </div>
              <button
                type="button"
                onClick={onToggleCollapse}
                className="btn btn-sm btn-light bg-transparent border-0 d-none d-lg-inline-flex align-items-center justify-content-center text-muted flex-shrink-0"
                style={{ width: '34px', height: '34px', borderRadius: '8px' }}
                title="Close sidebar"
                aria-label="Close sidebar"
              >
                <PanelLeftClose size={18} />
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={onToggleCollapse}
              className="btn btn-sm btn-light bg-transparent border-0 d-none d-lg-inline-flex align-items-center justify-content-center text-muted"
              style={{ width: '38px', height: '38px', borderRadius: '8px' }}
              title="Open sidebar"
              aria-label="Open sidebar"
            >
              <PanelLeftOpen size={19} />
            </button>
          )}
          <button
            type="button"
            onClick={onCloseMobile}
            className="btn btn-sm btn-light d-lg-none p-1"
            aria-label="Close navigation"
          >
            <X size={18} />
          </button>
        </div>

        <div className="ta-sidebar-nav-wrap ta-scrollbar">
          <div className="ta-menu-label">{isCollapsed ? '...' : 'Menu'}</div>

          <nav className="d-flex flex-column">
            {visibleItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  title={isCollapsed ? item.label : undefined}
                  onClick={() => {
                    onSelectNav(item.id);
                    onCloseMobile();
                  }}
                  className={`ta-nav-btn ${isActive ? 'active' : ''}`}
                >
                  <Icon size={18} strokeWidth={1.9} className="flex-shrink-0" />
                  {!isCollapsed && <span className="text-truncate">{item.label}</span>}
                </button>
              );
            })}
          </nav>
        </div>
      </aside>
    </>
  );
}
