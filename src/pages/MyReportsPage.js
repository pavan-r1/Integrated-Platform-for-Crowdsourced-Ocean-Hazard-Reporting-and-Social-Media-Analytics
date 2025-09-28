import React, { useState } from 'react';
import './MyReportsPage.css';
import { useNavigate } from 'react-router-dom';

const reports = [
  {
    id: 'DR2024001',
    type: 'Flood',
    status: 'Verified',
    location: 'Lajpat Nagar, New Delhi',
    description: 'Severe waterlogging on main road affecting traffic',
    evidence: ['photo', 'video'],
    date: '11 Sept 2024, 10:30 am',
    verifiedBy: 'Delhi Emergency Response Team',
  },
  {
    id: 'DR2024002',
    type: 'Fire',
    status: 'Pending',
    location: 'Karol Bagh Market, Delhi',
    description: 'Smoke visible from electronics shop',
    evidence: ['photo', 'audio'],
    date: '10 Sept 2024, 03:45 pm',
    reviewStatus: 'Under review by emergency response team',
  },
];

const tabs = [
  { label: 'All', value: 'All' },
  { label: 'Verified', value: 'Verified' },
  { label: 'Pending', value: 'Pending' },
  { label: 'Rejected', value: 'Rejected' },
];

export default function MyReportsPage() {
  const [activeTab, setActiveTab] = useState('All');
  const navigate = useNavigate();
  const filteredReports = activeTab === 'All' ? reports : reports.filter(r => r.status === activeTab);

  return (
    <div className="my-reports-page" style={{ background: '#fff', minHeight: '100vh', padding: 24 }}>
      <header style={{ background: '#22c55e', borderRadius: 16, padding: '18px 24px', color: '#fff', marginBottom: 24 }}>
        <div style={{ fontWeight: 700, fontSize: '1.3rem' }}>My Reports</div>
        <div style={{ fontWeight: 500, fontSize: '1rem' }}>Track your disaster reports</div>
      </header>
      <nav style={{ display: 'flex', gap: 10, marginBottom: 18 }}>
        {tabs.map(tab => (
          <button
            key={tab.value}
            style={{
              background: activeTab === tab.value ? '#22c55e' : '#fff',
              color: activeTab === tab.value ? '#fff' : '#22c55e',
              border: `1px solid #22c55e`,
              borderRadius: 8,
              padding: '8px 18px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
            onClick={() => setActiveTab(tab.value)}
          >
            {tab.label}
          </button>
        ))}
      </nav>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        {filteredReports.map(report => (
          <div key={report.id} className="report-card" style={{ background: '#fff', borderRadius: 16, boxShadow: '0 1px 4px rgba(0,0,0,0.06)', padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
              <span style={{ fontSize: 22, color: '#ef4444' }}>⚠️</span>
              <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>{report.type}</span>
              {report.status === 'Verified' && <span style={{ background: '#22c55e', color: '#fff', borderRadius: 8, padding: '2px 10px', fontWeight: 600, fontSize: '0.95rem' }}>Verified</span>}
              {report.status === 'Pending' && <span style={{ background: '#fde68a', color: '#b45309', borderRadius: 8, padding: '2px 10px', fontWeight: 600, fontSize: '0.95rem' }}>Pending</span>}
            </div>
            <div style={{ color: '#6b7280', fontSize: '0.95rem', marginBottom: 6 }}>@ {report.location}</div>
            <div style={{ color: '#222', fontWeight: 500, marginBottom: 8 }}>{report.description}</div>
            <div style={{ marginBottom: 8 }}>
              <span style={{ fontWeight: 600 }}>Evidence:</span>
              {report.evidence.map(ev => (
                <span key={ev} style={{ background: '#f3f4f6', color: '#222', borderRadius: 8, padding: '2px 10px', fontWeight: 600, fontSize: '0.95rem', marginLeft: 8 }}>{ev}</span>
              ))}
            </div>
            <div style={{ color: '#888', fontSize: '0.95rem', marginBottom: 8 }}>Reported: {report.date} <span style={{ background: '#f3f4f6', color: '#222', borderRadius: 8, padding: '2px 10px', fontWeight: 600, fontSize: '0.95rem', marginLeft: 8 }}>{report.id}</span></div>
            {report.verifiedBy && (
              <div style={{ background: '#d1fae5', color: '#059669', borderRadius: 8, padding: '8px 12px', fontWeight: 600, fontSize: '0.95rem', marginBottom: 8 }}>
                Verified by: {report.verifiedBy}
              </div>
            )}
            {report.reviewStatus && (
              <div style={{ background: '#fef9c3', color: '#b45309', borderRadius: 8, padding: '8px 12px', fontWeight: 600, fontSize: '0.95rem', marginBottom: 8 }}>
                {report.reviewStatus}
              </div>
            )}
            <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
              <button style={{ background: '#22c55e', color: '#fff', border: 'none', borderRadius: 8, padding: '8px 18px', fontWeight: 600, fontSize: '1rem', cursor: 'pointer' }} onClick={() => navigate(`/report/${report.id}`)}>View Details</button>
              <button style={{ background: '#2563eb', color: '#fff', border: 'none', borderRadius: 8, padding: '8px 18px', fontWeight: 600, fontSize: '1rem', cursor: 'pointer' }}>Share</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
