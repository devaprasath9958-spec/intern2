import React, { useState } from 'react';
import ContentCard from '../../components/common/ContentCard';
import StatusBadge from '../../components/common/StatusBadge';

export default function NotificationsPage({ notifications = [], unreadCount, onMarkAllRead }) {
  const [filter, setFilter] = useState('ALL');

  const rows = filter === 'UNREAD' && unreadCount > 0 ? notifications.slice(0, unreadCount) : notifications;

  return (
    <ContentCard
      title="Notifications"
      subtitle="Stay updated on food menus, fee reminders, and hostel operations."
      actions={
        <div className="d-flex flex-wrap gap-2">
          <button
            type="button"
            className={`btn btn-sm ${filter === 'ALL' ? 'btn-ta-primary' : 'btn-ta-outline'}`}
            onClick={() => setFilter('ALL')}
          >
            All ({notifications.length})
          </button>
          <button
            type="button"
            className={`btn btn-sm ${filter === 'UNREAD' ? 'btn-ta-primary' : 'btn-ta-outline'}`}
            onClick={() => setFilter('UNREAD')}
          >
            Unread ({unreadCount})
          </button>
          {unreadCount > 0 && (
            <button type="button" className="btn btn-sm btn-ta-outline" onClick={onMarkAllRead}>
              Mark all read
            </button>
          )}
        </div>
      }
    >
      {rows.length === 0 ? (
        <p className="text-center text-muted small py-5 mb-0">You are all caught up.</p>
      ) : (
        <div className="d-flex flex-column">
          {rows.map((item, idx) => (
            <div
              key={item.id}
              className={`d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-2 py-3 ${
                idx < rows.length - 1 ? 'border-bottom' : ''
              }`}
            >
              <span className="small text-dark">{item.title}</span>
              <div className="d-flex align-items-center gap-3">
                {item.status && <StatusBadge label={item.status} variant={item.status === 'Published' ? 'success' : 'neutral'} />}
                <span className="text-muted ta-tabular" style={{ fontSize: '0.75rem' }}>
                  {item.time}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </ContentCard>
  );
}
