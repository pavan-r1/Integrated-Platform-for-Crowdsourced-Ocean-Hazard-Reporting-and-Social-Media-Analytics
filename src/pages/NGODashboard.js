import React, { useState } from 'react';
import './NGODashboard.css';
import ReportManagement from './ReportManagement';
import MapDashboard from './MapDashboard';
import SocialMonitoring from './SocialMonitoring';
import Archive from './Archive';

// Offline indicator component
function OfflineIndicator() {
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      background: '#f59e42',
      color: '#fff',
      textAlign: 'center',
      padding: '8px 0',
      zIndex: 9999,
      fontWeight: 600,
      fontSize: '1rem',
    }}>
      You are offline. Some features may be unavailable.
    </div>
  );
}

const menuItems = [
  { key: 'Overview', label: 'Overview', icon: '🏠' },
  { key: 'Report Management', label: 'Report Management', icon: '📝' },
  { key: 'Map Dashboard', label: 'Map Dashboard', icon: '🗺️' },
  { key: 'Social Monitoring', label: 'Social Monitoring', icon: '📢' },
  { key: 'Archive', label: 'Archive', icon: '🗄️' },
];

export default function NGODashboard() {
  const [activePage, setActivePage] = useState('Overview');
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  React.useEffect(() => {
    function handleOnline() { setIsOffline(false); }
    function handleOffline() { setIsOffline(true); }
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);
  return (
    <div className="ngo-dashboard">
      {isOffline && <OfflineIndicator />}
      <div className="dashboard-merged">
        <div className="dashboard-left-menu">
          <div className="sidebar-header">
            <div className="sidebar-title">घटी परत गणे केंद्र</div>
            <div className="sidebar-sub">Moderator Dashboard</div>
            <button className="sidebar-lang-btn">🌐 भाषा निवडा</button>
          </div>
          <nav className="sidebar-menu">
            {menuItems.map(item => (
              <button
                key={item.key}
                className={`sidebar-menu-item${activePage === item.key ? ' active' : ''}`}
                onClick={() => setActivePage(item.key)}
                aria-current={activePage === item.key ? 'page' : undefined}
              >
                <span className="sidebar-menu-icon">{item.icon}</span>
                <span className="sidebar-menu-label">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
        <div className="dashboard-main-content">
          {activePage === 'Overview' && (
            <>
              <header className="dashboard-header">
                <div className="dashboard-header-left">
                  <h2>Dashboard Overview</h2>
                  <span className="dashboard-sub">Real-time disaster monitoring and response</span>
                </div>
                <div className="dashboard-header-right">
                  <span className="system-active">● System Active</span>
                  <button className="alerts-btn">Alerts</button>
                </div>
              </header>
              <div className="dashboard-cards-grid">
                <div className="dashboard-card reports-today">
                  <div className="card-title">Reports Today</div>
                  <div className="card-value">47</div>
                  <div className="card-desc">+12 from yesterday</div>
                  <span className="card-icon">📄</span>
                </div>
                <div className="dashboard-card verified-reports">
                  <div className="card-title">Verified Reports</div>
                  <div className="card-value">32</div>
                  <div className="card-bar"><div className="card-bar-fill" style={{width: '68%'}}></div></div>
                  <div className="card-desc">68% verification rate</div>
                  <span className="card-icon">✅</span>
                </div>
                <div className="dashboard-card pending-review">
                  <div className="card-title">Pending Review</div>
                  <div className="card-value">15</div>
                  <button className="review-btn">Review Now</button>
                  <span className="card-icon">⏰</span>
                </div>
                <div className="dashboard-card active-alerts">
                  <div className="card-title">Active Alerts</div>
                  <div className="card-value">8</div>
                  <button className="details-map-btn">View Details Map</button>
                  <span className="card-icon">📍</span>
                </div>
                <div className="dashboard-card active-reporters">
                  <div className="card-title">Active Reporters</div>
                  <div className="card-value">234</div>
                  <div className="card-desc">Last 24 hours activity</div>
                  <span className="card-icon">👥</span>
                </div>
                <div className="dashboard-card avg-response">
                  <div className="card-title">Avg Response Time</div>
                  <div className="card-value">4.2 min</div>
                  <div className="card-desc">0.8 min faster than target</div>
                  <span className="card-icon">📊</span>
                </div>
              </div>
              <div className="dashboard-lists-row">
                <div className="dashboard-list recent-reports-list">
                  <div className="list-header">
                    <span className="list-title">Recent Reports</span>
                    <button className="list-action">View All</button>
                  </div>
                  <div className="list-items">
                    <div className="list-report flood">
                      <span className="report-type">Flood</span>
                      <span className="report-location">Lajpat Nagar, Delhi</span>
                      <span className="report-reporter">Citizen Reporter #2341</span>
                      <span className="report-score">AI Quality Score: 92%</span>
                      <span className="report-status pending">Pending Review</span>
                      <span className="report-time">2 minutes ago</span>
                      <span className="report-id">DR2024047</span>
                    </div>
                    <div className="list-report fire">
                      <span className="report-type">Fire</span>
                      <span className="report-location">Karol Bagh Market, Delhi</span>
                      <span className="report-reporter">Citizen Reporter #1876</span>
                      <span className="report-score">AI Quality Score: 89%</span>
                      <span className="report-status verified">Verified Reports</span>
                      <span className="report-time">8 minutes ago</span>
                      <span className="report-id">DR2024046</span>
                    </div>
                    <div className="list-report accident">
                      <span className="report-type">Accident</span>
                      <span className="report-location">Ring Road, Delhi</span>
                      <span className="report-reporter">Citizen Reporter #3421</span>
                      <span className="report-score">AI Quality Score: 76%</span>
                      <span className="report-status verified">Verified Reports</span>
                      <span className="report-time">15 minutes ago</span>
                      <span className="report-id">DR2024045</span>
                    </div>
                  </div>
                </div>
                <div className="dashboard-list active-alerts-list">
                  <div className="list-header">
                    <span className="list-title">Active Alerts</span>
                    <button className="list-action">View Details Map</button>
                  </div>
                  <div className="list-items">
                    <div className="list-alert flood">
                      <span className="alert-location">Lajpat Nagar</span>
                      <span className="alert-type">Flood</span>
                      <span className="alert-count">23 Reports</span>
                    </div>
                    <div className="list-alert fire">
                      <span className="alert-location">Karol Bagh</span>
                      <span className="alert-type">Fire</span>
                      <span className="alert-count">12 Reports</span>
                    </div>
                    <div className="list-alert landslide">
                      <span className="alert-location">Rohini Sector 7</span>
                      <span className="alert-type">Landslide</span>
                      <span className="alert-count">8 Reports</span>
                    </div>
                    <div className="list-alert waterlogging">
                      <span className="alert-location">Dwarka</span>
                      <span className="alert-type">Waterlogging</span>
                      <span className="alert-count">5 Reports</span>
                    </div>
                  </div>
                </div>
              </div>
              <section className="quick-actions">
                <div className="quick-actions-title">Quick Actions</div>
                {/* Add quick action buttons here if needed */}
              </section>
            </>
          )}
          {activePage === 'Report Management' && (
            <ReportManagement />
          )}
          {activePage === 'Map Dashboard' && (
            <MapDashboard />
          )}
          {activePage === 'Social Monitoring' && (
            <SocialMonitoring />
          )}
          {activePage === 'Archive' && (
            <Archive />
          )}
          {/* Add other sections/pages as needed */}
        </div>
      </div>
    </div>
  );
}
