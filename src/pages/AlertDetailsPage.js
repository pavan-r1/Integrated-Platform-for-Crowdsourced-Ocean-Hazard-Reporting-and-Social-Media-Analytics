import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './AlertDetailsPage.css';

// Sample alert data (replace with API or props as needed)
const sampleAlerts = {
  '1': {
    title: 'Flash Flood Alert - Delhi NCR',
    critical: true,
    description: 'Heavy rainfall predicted for next 6 hours. Avoid waterlogged areas. Emergency services on high alert.',
    location: 'Delhi, NCR Region',
    time: '5 minutes ago',
    source: 'India Meteorological Department',
    type: 'Emergency',
  },
  '2': {
    title: 'Cyclone Warning - East Coast',
    critical: true,
    description: 'Cyclone Michuang approaching Andhra Pradesh coast. Wind speed up to 90 kmph expected.',
    location: 'Andhra Pradesh, Tamil Nadu',
    time: '2 hours ago',
    source: 'National Disaster Management Authority',
    type: 'Weather',
  },
};

export default function AlertDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const alert = sampleAlerts[id] || sampleAlerts['1'];

  return (
    <div style={{ background: '#fff', minHeight: '100vh', padding: 24 }}>
      <header style={{ background: '#f87171', borderRadius: 16, padding: '18px 24px', color: '#fff', marginBottom: 24 }}>
        <div style={{ fontWeight: 700, fontSize: '1.3rem' }}>Alerts & Notifications</div>
        <div style={{ fontWeight: 500, fontSize: '1rem' }}>Stay informed, stay safe</div>
      </header>
      <div style={{ background: '#fee2e2', borderRadius: 12, padding: '14px 18px', marginBottom: 18, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontWeight: 600, color: '#dc2626' }}>2 Active Alerts</span>
        <button style={{ background: '#dc2626', color: '#fff', border: 'none', borderRadius: 8, padding: '8px 18px', fontWeight: 600, fontSize: '1rem', cursor: 'pointer' }}>View Details</button>
      </div>
      <section style={{ background: '#f3f4f6', borderRadius: 12, padding: '18px 18px', marginBottom: 18 }}>
        <div style={{ fontWeight: 600, marginBottom: 10 }}>Notification Settings</div>
        <div style={{ display: 'flex', gap: 24, marginBottom: 10 }}>
          <div>
            <span role="img" aria-label="sound" style={{ fontSize: 20 }}>🔊</span> Sound Alerts
            <input type="checkbox" style={{ marginLeft: 8 }} defaultChecked />
          </div>
          <div>
            <span role="img" aria-label="push" style={{ fontSize: 20 }}>📲</span> Push Notifications
            <input type="checkbox" style={{ marginLeft: 8 }} defaultChecked />
          </div>
        </div>
      </section>
      <nav style={{ display: 'flex', gap: 10, marginBottom: 18 }}>
        <button style={{ background: '#fff', color: '#dc2626', border: '1px solid #dc2626', borderRadius: 8, padding: '8px 18px', fontWeight: 600, cursor: 'pointer' }}>All Alerts</button>
        <button style={{ background: '#fff', color: '#f59e42', border: '1px solid #f59e42', borderRadius: 8, padding: '8px 18px', fontWeight: 600, cursor: 'pointer' }}>Emergency</button>
        <button style={{ background: '#fff', color: '#2563eb', border: '1px solid #2563eb', borderRadius: 8, padding: '8px 18px', fontWeight: 600, cursor: 'pointer' }}>Weather</button>
      </nav>
      <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 1px 4px rgba(0,0,0,0.06)', padding: 24, marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
          <div style={{ fontWeight: 700, fontSize: '1.1rem', color: '#dc2626' }}>{alert.title}</div>
          {alert.critical && <span style={{ background: '#dc2626', color: '#fff', borderRadius: 8, padding: '4px 12px', fontWeight: 600 }}>Critical</span>}
        </div>
        <div style={{ color: '#222', fontWeight: 500, marginBottom: 8 }}>{alert.description}</div>
        <div style={{ color: '#6b7280', fontSize: '0.95rem', marginBottom: 8 }}>
          <span role="img" aria-label="location" style={{ fontSize: 18 }}>📍</span> {alert.location}
        </div>
        <div style={{ color: '#888', fontSize: '0.95rem', marginBottom: 8 }}>{alert.time}</div>
        <div style={{ color: '#222', fontWeight: 500, marginBottom: 8 }}>Source: {alert.source}</div>
        <div style={{ display: 'flex', gap: 10, marginBottom: 8 }}>
          <button style={{ background: '#2563eb', color: '#fff', border: 'none', borderRadius: 8, padding: '8px 18px', fontWeight: 600, fontSize: '1rem', cursor: 'pointer' }}>Speak Text</button>
          <button style={{ background: '#f59e42', color: '#fff', border: 'none', borderRadius: 8, padding: '8px 18px', fontWeight: 600, fontSize: '1rem', cursor: 'pointer' }}>Share</button>
          <button style={{ background: '#dc2626', color: '#fff', border: 'none', borderRadius: 8, padding: '8px 18px', fontWeight: 600, fontSize: '1rem', cursor: 'pointer' }} onClick={() => navigate(-1)}>Back</button>
        </div>
      </div>
    </div>
  );
}
