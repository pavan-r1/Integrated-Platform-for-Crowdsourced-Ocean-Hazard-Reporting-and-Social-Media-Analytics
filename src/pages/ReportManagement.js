import React, { useState } from 'react';
import './ReportManagement.css';

const reports = [
  {
    id: 'DR2024047',
    type: 'Flood',
    location: 'Lajpat Nagar, New Delhi',
    reporter: 'Raj Kumar',
    contact: '+91-98765-43210',
    time: '11/9/2024, 10:30:00 am',
    quality: 92,
    status: 'Pending',
  },
  {
    id: 'DR2024046',
    type: 'Fire',
    location: 'Karol Bagh Market, Delhi',
    reporter: 'Priya Sharma',
    contact: '+91-87654-32109',
    time: '11/9/2024, 9:45:00 am',
    quality: 89,
    status: 'Verified',
  },
  {
    id: 'DR2024045',
    type: 'Accident',
    location: 'Ring Road, Delhi',
    reporter: 'Anonymous Reporter',
    contact: 'Hidden',
    time: '11/9/2024, 8:20:00 am',
    quality: 45,
    status: 'Rejected',
  },
  {
    id: 'DR2024044',
    type: 'Landslide',
    location: 'Rohini Sector 7, Delhi',
    reporter: 'Amit Singh',
    contact: '+91-76543-21098',
    time: '10/9/2024, 3:30:00 pm',
    quality: 78,
    status: 'Flagged',
  },
];

const statusColors = {
  Pending: 'pending',
  Verified: 'verified',
  Rejected: 'rejected',
  Flagged: 'flagged',
};

export default function ReportManagement() {
  const [filter, setFilter] = useState('All');
  const filteredReports = filter === 'All' ? reports : reports.filter(r => r.status === filter);

  return (
    <div className="report-management-page">
      <div className="report-management-header">
        <h2>Report Management</h2>
        <span className="report-management-sub">Review and verify disaster reports</span>
        <button className="export-btn">⭳ Export</button>
      </div>
      <div className="report-management-search-row">
        <input className="report-search" placeholder="Search reports by type, location, or ID..." />
        <div className="report-filters">
          {['All', 'Pending', 'Verified', 'Rejected', 'Flagged'].map(f => (
            <button
              key={f}
              className={`filter-btn${filter === f ? ' selected' : ''}`}
              onClick={() => setFilter(f)}
            >{f} <span className="filter-count">{f === 'All' ? reports.length : reports.filter(r => r.status === f).length}</span></button>
          ))}
        </div>
      </div>
      <div className="report-table-container">
        <table className="report-table">
          <thead>
            <tr>
              <th>Report ID</th>
              <th>Type & Location</th>
              <th>Reporter</th>
              <th>Time</th>
              <th>AI Quality</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredReports.map(r => (
              <tr key={r.id}>
                <td>{r.id}</td>
                <td>
                  <div className="type-location">
                    <span className={`type-badge ${r.type.toLowerCase()}`}>{r.type}</span>
                    <span className="location">{r.location}</span>
                  </div>
                </td>
                <td>
                  <div className="reporter-info">
                    <span>{r.reporter}</span>
                    <span className="contact">{r.contact}</span>
                  </div>
                </td>
                <td><span className="report-time">🕒 {r.time}</span></td>
                <td>
                  <span className="quality-badge">{r.quality}%</span>
                  <span className="quality-icons">📷 🗣️</span>
                </td>
                <td>
                  <span className={`status-badge ${statusColors[r.status]}`}>{r.status}</span>
                </td>
                <td>
                  <div className="action-btns">
                    {r.status === 'Pending' && <button className="action-btn verify">✔️</button>}
                    {r.status === 'Pending' && <button className="action-btn reject">❌</button>}
                    <button className="action-btn view">👁️</button>
                    <button className="action-btn flag">🚩</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="report-management-footer">
        <button className="reanalyze-btn">Reanalyze</button>
        <div className="lang-select-row">
          <span className="lang-label">🌐 भाषा निवडा</span>
          <select className="lang-dropdown">
            <option value="mr">मराठी MR</option>
            <option value="en">English EN</option>
            <option value="hi">हिंदी HI</option>
          </select>
        </div>
      </div>
    </div>
  );
}
