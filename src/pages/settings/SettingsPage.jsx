import React, { useState } from 'react';
import ContentCard from '../../components/common/ContentCard';
import StatusBadge from '../../components/common/StatusBadge';

export default function SettingsPage({ currentUser, onNotify }) {
  const [hostelName, setHostelName] = useState('CodeSpark Smart Hostel');
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [menuAlerts, setMenuAlerts] = useState(true);

  const handleSave = (e) => {
    e.preventDefault();
    onNotify?.('Settings saved successfully.');
  };

  return (
    <div className="row g-4">
      <div className="col-12 col-lg-7">
        <ContentCard title="Account &amp; Hostel Settings" subtitle="Manage profile details and notification preferences.">
          <form onSubmit={handleSave} className="d-flex flex-column gap-3">
            <div>
              <label className="form-label small fw-medium">Hostel Name</label>
              <input className="form-control form-control-sm" value={hostelName} onChange={(e) => setHostelName(e.target.value)} />
            </div>
            <div className="row g-3">
              <div className="col-sm-6">
                <label className="form-label small fw-medium">Logged-in User</label>
                <input className="form-control form-control-sm" value={currentUser?.name || ''} disabled />
              </div>
              <div className="col-sm-6">
                <label className="form-label small fw-medium">Role</label>
                <input className="form-control form-control-sm" value={currentUser?.roleLabel || ''} disabled />
              </div>
            </div>
            <div className="form-check form-switch mt-2">
              <input className="form-check-input" type="checkbox" id="swEmail" checked={emailAlerts} onChange={(e) => setEmailAlerts(e.target.checked)} />
              <label className="form-check-label small" htmlFor="swEmail">Enable email notifications for fee &amp; complaint updates</label>
            </div>
            <div className="form-check form-switch">
              <input className="form-check-input" type="checkbox" id="swMenu" checked={menuAlerts} onChange={(e) => setMenuAlerts(e.target.checked)} />
              <label className="form-check-label small" htmlFor="swMenu">Notify residents when daily or weekly food menus are published</label>
            </div>
            <div className="mt-2">
              <button type="submit" className="btn btn-sm btn-ta-primary px-4">Save Preferences</button>
            </div>
          </form>
        </ContentCard>
      </div>

      <div className="col-12 col-lg-5">
        <ContentCard title="System Status" subtitle="Active CodeSpark Smart Hostel modules.">
          <div className="d-flex flex-column gap-3 small">
            <div className="d-flex justify-content-between align-items-center border-bottom pb-2">
              <span>Food Management</span>
              <StatusBadge label="Active" variant="success" />
            </div>
            <div className="d-flex justify-content-between align-items-center border-bottom pb-2">
              <span>Room &amp; Bed Management</span>
              <StatusBadge label="Active" variant="success" />
            </div>
            <div className="d-flex justify-content-between align-items-center border-bottom pb-2">
              <span>Fee &amp; Financial Reports</span>
              <StatusBadge label="Active" variant="success" />
            </div>
            <div className="d-flex justify-content-between align-items-center">
              <span>Complaint &amp; Visitor Modules</span>
              <StatusBadge label="Active" variant="success" />
            </div>
          </div>
        </ContentCard>
      </div>
    </div>
  );
}
