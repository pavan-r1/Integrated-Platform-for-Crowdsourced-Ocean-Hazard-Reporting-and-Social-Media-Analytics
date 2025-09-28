import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './ReportDisasterForm.css';

// Disaster types for step 1
const disasterTypes = [
  { type: 'Flood', color: '#e0e7ff', icon: '🌊' },
  { type: 'Cyclone', color: '#f3f4f6', icon: '🌪️' },
  { type: 'Fire', color: '#fee2e2', icon: '🔥' },
  { type: 'Landslide', color: '#fef9c3', icon: '⛰️' },
  { type: 'Accident', color: '#fef3c7', icon: '🚗' },
  { type: 'Other', color: '#ede9fe', icon: '❓' },
];

export default function ReportDisasterForm({ onSubmit }) {
  // Step state
  const [step, setStep] = useState(1);
  // Disaster type
  const [selectedType, setSelectedType] = useState('');
  // Evidence file
  const [file, setFile] = useState(null);
  // Offline indicator
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  // Submission state
  const [submitted, setSubmitted] = useState(false);
  // Report ID
  const [reportId, setReportId] = useState(null);
  // Navigation
  const navigate = useNavigate();

  // Listen for online/offline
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

  // Step 1: Select disaster type
  const handleTypeSelect = (type) => {
    setSelectedType(type);
    setStep(2);
  };

  // Step 2: Upload evidence
  const handleFileChange = (e) => {
    setFile(e.target.files[0] || null);
  };

  // Step 3: Continue to review
  const handleContinueStep3 = () => {
    setStep(4);
  };

  // Step 4: Submit report
  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would send the report to backend, including file
    if (onSubmit) onSubmit({ disasterType: selectedType, file });
    const fakeId = '#DR' + Math.floor(4000 + Math.random() * 1000);
    setReportId(fakeId);
    setSubmitted(true);
    setTimeout(() => {
      navigate('/dashboard');
    }, 2500);
  };

  // Back button logic
  const handleBack = () => {
    if (step === 1) {
      navigate('/dashboard');
    } else {
      setStep(step - 1);
    }
  };

  return (
    <div className="report-disaster-form">
      {/* Submission success page */}
      {submitted ? (
        <div style={{ background: '#ecfdf5', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: '#fff', borderRadius: 16, padding: 32, boxShadow: '0 1px 4px rgba(0,0,0,0.06)', textAlign: 'center', maxWidth: 400 }}>
            <div style={{ marginBottom: 18 }}>
              <span style={{ background: '#22c55e', borderRadius: '50%', width: 60, height: 60, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ color: '#fff', fontSize: 38 }}>✔️</span>
              </span>
            </div>
            <div style={{ fontWeight: 700, fontSize: '1.3rem', color: '#16a34a', marginBottom: 10 }}>Report Submitted!</div>
            <div style={{ color: '#222', fontWeight: 500, marginBottom: 16 }}>
              Your disaster report has been submitted successfully. Our team will verify it shortly.
            </div>
            <div style={{ background: '#bbf7d0', color: '#059669', borderRadius: 8, padding: '4px 16px', fontWeight: 600, fontSize: '1rem', display: 'inline-block', marginBottom: 12 }}>
              Report ID: {reportId}
            </div>
            <div style={{ color: '#888', fontSize: '1rem' }}>Redirecting to home screen...</div>
          </div>
        </div>
      ) : (
        <>
          {isOffline && (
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
              You are offline. You can still fill the report and submit when online.
            </div>
          )}
          <div className="report-header">
            <span className="report-title">Report Disaster</span>
            <div className="report-progress">
              {[1,2,3,4].map(n => (
                <span key={n} className={`progress-step${step>=n?' active':''}`}>{n}</span>
              ))}
            </div>
          </div>
          <form onSubmit={handleSubmit}>
            {step === 1 && (
              <div className="disaster-type-section">
                <div className="disaster-type-label">
                  <span className="disaster-type-icon">⚠️</span>
                  What type of disaster are you reporting?
                </div>
                <div className="disaster-type-list">
                  {disasterTypes.map(dt => (
                    <button
                      type="button"
                      key={dt.type}
                      className="disaster-type-card"
                      style={{ background: dt.color }}
                      onClick={() => handleTypeSelect(dt.type)}
                    >
                      <span className="disaster-type-card-icon">{dt.icon}</span>
                      {dt.type}
                    </button>
                  ))}
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-start', marginTop: 18 }}>
                  <button type="button" style={{ background: '#fff', color: '#222', border: '1px solid #e5e7eb', borderRadius: 8, padding: '10px 24px', fontWeight: 600, fontSize: '1rem', cursor: 'pointer' }} onClick={handleBack}>Back</button>
                </div>
              </div>
            )}
            {step === 2 && (
              <div className="evidence-section" style={{ background: '#fff', borderRadius: 16, padding: 24, boxShadow: '0 1px 4px rgba(0,0,0,0.06)', marginBottom: 24 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                  <span role="img" aria-label="camera" style={{ fontSize: 22 }}>📷</span>
                  <span style={{ fontWeight: 600 }}>Add Evidence</span>
                  <span style={{ color: '#888', fontWeight: 400 }}>(Optional but Recommended)</span>
                </div>
                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontWeight: 500, marginBottom: 6, display: 'block' }}>Upload image or video evidence:</label>
                  <input
                    type="file"
                    accept="image/*,video/*"
                    onChange={handleFileChange}
                    style={{ marginBottom: 8 }}
                  />
                  {file && (
                    <div style={{ marginTop: 8 }}>
                      <span style={{ fontSize: '0.95rem', color: '#555' }}>Selected: {file.name}</span>
                    </div>
                  )}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                  <button type="button" style={{ background: '#16a34a', color: '#fff', border: 'none', borderRadius: 10, padding: '18px 0', fontWeight: 600, fontSize: '1.1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
                    <span style={{ fontSize: 24 }}>📷</span>
                    Camera
                  </button>
                  <button type="button" style={{ background: '#dc2626', color: '#fff', border: 'none', borderRadius: 10, padding: '18px 0', fontWeight: 600, fontSize: '1.1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
                    <span style={{ fontSize: 24 }}>🎥</span>
                    Record Video
                  </button>
                  <button type="button" style={{ background: '#2563eb', color: '#fff', border: 'none', borderRadius: 10, padding: '18px 0', fontWeight: 600, fontSize: '1.1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
                    <span style={{ fontSize: 24 }}>🎤</span>
                    Voice Note
                  </button>
                  <button type="button" style={{ background: '#7c3aed', color: '#fff', border: 'none', borderRadius: 10, padding: '18px 0', fontWeight: 600, fontSize: '1.1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
                    <span style={{ fontSize: 24 }}>📝</span>
                    Voice to Text
                  </button>
                </div>
                <div style={{ background: '#e0e7ff', borderRadius: 8, padding: '10px 16px', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span role="img" aria-label="sign" style={{ fontSize: 22 }}>🤟</span>
                  <span style={{ fontWeight: 600, color: '#2563eb' }}>Sign Language Support:</span>
                  <span style={{ color: '#333', fontWeight: 400 }}>Use camera to record sign language descriptions</span>
                </div>
                <div style={{ background: '#f3e8ff', borderRadius: 8, padding: '14px 16px', marginBottom: 16 }}>
                  <div style={{ fontWeight: 600, color: '#7c3aed', marginBottom: 8 }}>🎤 Voice Description</div>
                  <button type="button" style={{ background: '#111', color: '#fff', border: 'none', borderRadius: 6, padding: '8px 18px', fontWeight: 600, fontSize: '1rem', marginBottom: 8, cursor: 'pointer' }}>Start Voice Input</button>
                  <input type="text" placeholder="Speak to describe the situation..." style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #e5e7eb', fontSize: '1rem', marginBottom: 4 }} />
                </div>
                <div style={{ marginBottom: 16 }}>
                  <div style={{ fontWeight: 600, marginBottom: 6 }}>Description (Optional)</div>
                  <input type="text" placeholder="Describe what you're witnessing..." style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #e5e7eb', fontSize: '1rem' }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 18 }}>
                  <button type="button" style={{ background: '#fff', color: '#222', border: '1px solid #e5e7eb', borderRadius: 8, padding: '10px 24px', fontWeight: 600, fontSize: '1rem', cursor: 'pointer' }} onClick={handleBack}>Back</button>
                  <button type="button" style={{ background: '#ef4444', color: '#fff', border: 'none', borderRadius: 8, padding: '10px 24px', fontWeight: 600, fontSize: '1rem', cursor: 'pointer' }} onClick={() => setStep(3)}>Continue</button>
                </div>
              </div>
            )}
            {step === 3 && (
              <div className="location-section" style={{ background: '#fff', borderRadius: 16, padding: 24, boxShadow: '0 1px 4px rgba(0,0,0,0.06)', marginBottom: 24 }}>
                <div style={{ fontWeight: 600, fontSize: '1.1rem', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span role="img" aria-label="location" style={{ fontSize: 22, color: '#16a34a' }}>📍</span>
                  Confirm Location
                </div>
                <div style={{ background: '#dcfce7', borderRadius: 8, padding: '10px 16px', marginBottom: 16, display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <span style={{ fontWeight: 600, color: '#16a34a' }}>Current Location <span style={{ background: '#bbf7d0', color: '#059669', fontWeight: 500, fontSize: '0.85rem', borderRadius: 6, padding: '2px 8px', marginLeft: 8 }}>GPS Active</span></span>
                  <span style={{ color: '#222', fontWeight: 500 }}>New Delhi, India (Auto-detected)</span>
                </div>
                <div style={{ background: '#f3f4f6', borderRadius: 12, padding: '32px 0', textAlign: 'center', marginBottom: 16, color: '#6b7280', fontWeight: 500 }}>
                  <span style={{ fontSize: 32 }}>📍</span>
                  <div style={{ marginTop: 8 }}>Interactive Map View<br /><span style={{ fontSize: '0.95rem', color: '#888' }}>Tap to adjust pin location</span></div>
                </div>
                <div style={{ marginBottom: 16 }}>
                  <div style={{ fontWeight: 600, marginBottom: 6 }}>Manual Location (if GPS unavailable)</div>
                  <input type="text" placeholder="Enter location manually..." style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #e5e7eb', fontSize: '1rem' }} />
                </div>
                <div style={{ background: '#fef9c3', borderRadius: 8, padding: '10px 16px', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span role="img" aria-label="accuracy" style={{ fontSize: 22 }}>📍</span>
                  <span style={{ fontWeight: 600, color: '#eab308' }}>Accuracy Matters:</span>
                  <span style={{ color: '#333', fontWeight: 400 }}>Precise location helps emergency responders reach the right place quickly.</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 18 }}>
                  <button type="button" style={{ background: '#fff', color: '#222', border: '1px solid #e5e7eb', borderRadius: 8, padding: '10px 24px', fontWeight: 600, fontSize: '1rem', cursor: 'pointer' }} onClick={handleBack}>Back</button>
                  <button type="button" style={{ background: '#ef4444', color: '#fff', border: 'none', borderRadius: 8, padding: '10px 24px', fontWeight: 600, fontSize: '1rem', cursor: 'pointer' }} onClick={handleContinueStep3}>Continue</button>
                </div>
              </div>
            )}
            {step === 4 && (
              <div className="review-section" style={{ background: '#fff', borderRadius: 16, padding: 24, boxShadow: '0 1px 4px rgba(0,0,0,0.06)', marginBottom: 24 }}>
                <div style={{ fontWeight: 600, fontSize: '1.1rem', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span role="img" aria-label="review" style={{ fontSize: 22, color: '#6366f1' }}>⤴️</span>
                  Review & Submit Report
                </div>
                <div style={{ marginBottom: 16 }}>
                  <div style={{ fontWeight: 600, marginBottom: 6 }}>Disaster Type:</div>
                  <span style={{ background: '#111', color: '#fff', borderRadius: 8, padding: '4px 16px', fontWeight: 600, fontSize: '1rem', display: 'inline-block' }}>{selectedType || '-'}</span>
                </div>
                <div style={{ marginBottom: 16 }}>
                  <div style={{ fontWeight: 600, marginBottom: 6 }}>Evidence Files:</div>
                  <span style={{ background: '#f3f4f6', color: '#222', borderRadius: 8, padding: '4px 16px', fontWeight: 600, fontSize: '1rem', display: 'inline-block' }}>{file ? `1 file (${file.name})` : '0 files'}</span>
                </div>
                <div style={{ marginBottom: 16 }}>
                  <div style={{ fontWeight: 600, marginBottom: 6 }}>Location:</div>
                  <span style={{ background: '#f3f4f6', color: '#222', borderRadius: 8, padding: '4px 16px', fontWeight: 600, fontSize: '1rem', display: 'inline-block' }}>New Delhi, India (Auto-detected)</span>
                </div>
                <div style={{ background: '#fee2e2', borderRadius: 8, padding: '14px 16px', marginBottom: 16 }}>
                  <div style={{ fontWeight: 600, color: '#dc2626', marginBottom: 8 }}>Important Notice</div>
                  <ul style={{ color: '#dc2626', fontWeight: 500, fontSize: '1rem', margin: 0, paddingLeft: 18 }}>
                    <li>False reports may result in account suspension</li>
                    <li>Emergency services will be notified for verified reports</li>
                    <li>Your report helps save lives in your community</li>
                  </ul>
                </div>
                <div style={{ background: '#e0e7ff', borderRadius: 8, padding: '10px 16px', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span role="img" aria-label="offline" style={{ fontSize: 22 }}>🗂️</span>
                  <span style={{ fontWeight: 600, color: '#2563eb' }}>Offline Support:</span>
                  <span style={{ color: '#333', fontWeight: 400 }}>Report will be saved locally and uploaded when connection is restored.</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 18 }}>
                  <button type="button" style={{ background: '#fff', color: '#222', border: '1px solid #e5e7eb', borderRadius: 8, padding: '10px 24px', fontWeight: 600, fontSize: '1rem', cursor: 'pointer' }} onClick={handleBack}>Back</button>
                  <button type="submit" style={{ background: '#ef4444', color: '#fff', border: 'none', borderRadius: 8, padding: '10px 24px', fontWeight: 600, fontSize: '1rem', cursor: 'pointer' }}>Submit</button>
                </div>
              </div>
            )}
          </form>
        </>
      )}
    </div>
  );
}
