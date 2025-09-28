import React from 'react';
import './CitizenDashboard.css';

export default function CitizenDashboard() {
  return (
    <div className="citizen-dashboard">
      <header className="dashboard-header">
        <div>
          <h2>Dashboard Overview</h2>
          <span className="dashboard-sub">Real-time disaster monitoring and response</span>
        </div>
        <div className="dashboard-status">
          <span className="system-active">● System Active</span>
          <button className="alerts-btn">🔔 Alerts</button>
        </div>
      </header>
      <div className="dashboard-cards-row">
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
      <div className="dashboard-main-row">
        <section className="recent-reports">
          <div className="section-header">
            <span>Recent Reports</span>
            <button className="view-all-btn">View All</button>
          </div>
          <div className="reports-list">
            <div className="report-card flood">
              <span className="report-type">🚨 Flood</span>
              <span className="report-location">Lajpat Nagar, Delhi</span>
              <span className="report-reporter">Citizen Reporter #2341</span>
              <span className="report-score">AI Quality Score: 92%</span>
              <span className="report-status pending">Pending Review</span>
              <span className="report-time">2 minutes ago</span>
              <span className="report-id">DR2024047</span>
            </div>
            <div className="report-card fire">
              <span className="report-type">🔥 Fire</span>
              <span className="report-location">Karol Bagh Market, Delhi</span>
              <span className="report-reporter">Citizen Reporter #1876</span>
              <span className="report-score">AI Quality Score: 89%</span>
              <span className="report-status verified">Verified Reports</span>
              <span className="report-time">8 minutes ago</span>
              <span className="report-id">DR2024046</span>
            </div>
            <div className="report-card accident">
              <span className="report-type">⚠️ Accident</span>
              <span className="report-location">Ring Road, Delhi</span>
              <span className="report-reporter">Citizen Reporter #3421</span>
              <span className="report-score">AI Quality Score: 76%</span>
              <span className="report-status verified">Verified Reports</span>
              <span className="report-time">15 minutes ago</span>
              <span className="report-id">DR2024045</span>
            </div>
          </div>
        </section>
        <section className="active-alerts-section">
          <div className="section-header">
            <span>Active Alerts</span>
            <button className="details-map-btn">View Details Map</button>
          </div>
          <div className="alerts-list">
            <div className="alert-card flood">
              <span className="alert-location">Lajpat Nagar</span>
              <span className="alert-type">Flood</span>
              <span className="alert-count">23 Reports</span>
            </div>
            <div className="alert-card fire">
              <span className="alert-location">Karol Bagh</span>
              <span className="alert-type">Fire</span>
              <span className="alert-count">12 Reports</span>
            </div>
            <div className="alert-card landslide">
              <span className="alert-location">Rohini Sector 7</span>
              <span className="alert-type">Landslide</span>
              <span className="alert-count">8 Reports</span>
            </div>
            <div className="alert-card waterlogging">
              <span className="alert-location">Dwarka</span>
              <span className="alert-type">Waterlogging</span>
              <span className="alert-count">5 Reports</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
