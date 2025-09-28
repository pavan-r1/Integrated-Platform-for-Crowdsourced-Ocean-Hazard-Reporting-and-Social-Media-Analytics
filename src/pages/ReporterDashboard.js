import React from 'react';
import { useNavigate } from 'react-router-dom';
import './ReporterDashboard.css';

import { useState, useRef } from 'react';

function ReporterDashboard() {
  const navigate = useNavigate();
  const [showVoiceModal, setShowVoiceModal] = useState(false);
  const [voiceText, setVoiceText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef(null);

  const handleReportClick = () => {
    navigate('/report-disaster');
  };

  const handleStartVoice = () => {
    setShowVoiceModal(true);
    setVoiceText('');
    setIsListening(false);
  };

  const handleCloseVoice = () => {
    setShowVoiceModal(false);
    setIsListening(false);
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  };

  const handleVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window)) {
      alert('Speech Recognition not supported in this browser.');
      return;
    }
    setIsListening(true);
    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = 'en-IN';
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setVoiceText(transcript);
      setIsListening(false);
    };
    recognition.onerror = () => {
      setIsListening(false);
    };
    recognitionRef.current = recognition;
    recognition.start();
  };

  return (
    <div className="reporter-dashboard">
      <header className="dashboard-header">
        <div className="welcome-row">
          <span className="welcome-title">Welcome, Reporter</span>
          <span className="welcome-sub">Stay safe, stay vigilant</span>
        </div>
        <div className="location-row">
          <span className="location">Current: New Delhi, India</span>
          <span className="gps-status">GPS Active</span>
        </div>
      </header>
      <main className="dashboard-main">
        <div className="quick-actions">
          <button className="action-btn report" onClick={handleReportClick}>Report Disaster</button>
          <button className="action-btn map" onClick={() => navigate('/map')}>Map</button>
          <button className="action-btn reports" onClick={() => navigate('/my-reports')}>My Reports</button>
          <button className="action-btn alerts" onClick={() => navigate('/alert/1')}>Alerts</button>
        </div>
        <div className="voice-quick-report">
          <span className="voice-label">Voice Quick Report</span>
          <span className="voice-desc">Tap and speak to report instantly</span>
          <button className="voice-start" onClick={handleStartVoice}>Start</button>
        </div>
        {showVoiceModal && (
          <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.15)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ background: '#fee2e2', border: '2px dashed #f87171', borderRadius: 16, padding: 24, minWidth: 320, maxWidth: 340 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ background: '#ef4444', borderRadius: '50%', width: 36, height: 36, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ color: '#fff', fontSize: 22 }}>🎤</span>
                  </span>
                  <div>
                    <div style={{ fontWeight: 700, color: '#ef4444', fontSize: '1.05rem' }}>Voice Quick Report</div>
                    <div style={{ color: '#ef4444', fontSize: '0.95rem' }}>Tap and speak to report instantly</div>
                  </div>
                </div>
                <button style={{ background: '#ef4444', color: '#fff', border: 'none', borderRadius: 8, padding: '6px 14px', fontWeight: 600, fontSize: '1rem', cursor: 'pointer' }} onClick={handleCloseVoice}>Close</button>
              </div>
              <hr style={{ border: 'none', borderTop: '1px solid #f87171', margin: '10px 0' }} />
              <button style={{ background: '#111', color: '#fff', border: 'none', borderRadius: 8, padding: '8px 18px', fontWeight: 600, fontSize: '1rem', marginBottom: 8, cursor: 'pointer', width: '100%' }} onClick={handleVoiceInput} disabled={isListening}>
                {isListening ? 'Listening...' : 'Start Voice Input'}
              </button>
              <textarea
                style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #e5e7eb', fontSize: '1rem', marginBottom: 4, minHeight: 48 }}
                placeholder="Speak to report emergency..."
                value={voiceText}
                readOnly
              />
            </div>
          </div>
        )}
        <section className="recent-alerts">
          <div className="alerts-header">
            <span>Recent Alerts</span>
            <button className="view-all">View All</button>
          </div>
          <div className="alert-list" style={{background: '#f3e8ff', borderRadius: '12px', padding: '10px 0'}}>
            <div className="alert-card road" style={{background: '#f5f3ff'}}>
              <span className="alert-type road" style={{background: '#c4b5fd', color: '#6d28d9'}}>Road Warning</span>
              <span className="alert-location" style={{color: '#6d28d9'}}>Mumbai, Maharashtra</span>
              <span className="alert-time" style={{color: '#a78bfa'}}>1 minute ago</span>
              <button className="view-btn" style={{background: '#c4b5fd', color: '#fff'}} onClick={() => navigate('/alert/1')}>View</button>
            </div>
            <div className="alert-card cyclone" style={{background: '#ede9fe'}}>
              <span className="alert-type cyclone" style={{background: '#a78bfa', color: '#4c1d95'}}>Cyclone Alert</span>
              <span className="alert-location" style={{color: '#4c1d95'}}>Visakhapatnam, AP</span>
              <span className="alert-time" style={{color: '#c4b5fd'}}>2 hours ago</span>
              <button className="view-btn" style={{background: '#a78bfa', color: '#fff'}} onClick={() => navigate('/alert/2')}>View</button>
            </div>
          </div>
        </section>
        <div className="dashboard-stats">
          <div className="stat-box">
            <span className="stat-value">3</span>
            <span className="stat-label">Reports Submitted</span>
          </div>
          <div className="stat-box">
            <span className="stat-value">2</span>
            <span className="stat-label">Reports Verified</span>
          </div>
          <div className="stat-box">
            <span className="stat-value">24</span>
            <span className="stat-label">Points Earned</span>
          </div>
        </div>
        <section className="accessibility-features">
          <span className="access-title">Accessibility Features</span>
          <div className="access-row">
            <button className="access-btn voice">Voice Report</button>
            <button className="access-btn sign">Sign Language</button>
            <button className="access-btn offline">Offline Mode</button>
            <button className="access-btn translate">Translate</button>
          </div>
        </section>
      </main>
    </div>
  );
}

export default ReporterDashboard;
