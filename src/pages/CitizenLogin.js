import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './CitizenLogin.css';
import IndOceanxMainLogo from '../components/ShieldLogo';

function CitizenLogin() {
  const [method, setMethod] = useState('email');
  const navigate = useNavigate();
  const handleSignIn = (e) => {
    e.preventDefault();
    // Simulate successful sign-in
  setTimeout(() => navigate('/dashboard'), 500);
  };
  return (
    <div className="citizen-login-container">
      <div style={{ margin: '24px 0 16px 0' }}>
        <IndOceanxMainLogo style={{ width: 120, height: 'auto', margin: '0 auto' }} />
      </div>
      <h2>Welcome Back</h2>
      <div className="lang-switcher">
        <button>EN</button>
        <button>HI</button>
        <button>TA</button>
      </div>
      <div className="login-box">
        <h3>Sign In to Report</h3>
        <div className="login-methods">
          <button className={method === 'email' ? 'active' : ''} onClick={() => setMethod('email')}>📧 Email</button>
          <button className={method === 'phone' ? 'active' : ''} onClick={() => setMethod('phone')}>📞 Phone</button>
        </div>
        {method === 'email' ? (
          <input type="email" placeholder="Enter your email" />
        ) : (
          <input type="tel" placeholder="Enter your phone" />
        )}
        <input type="password" placeholder="Password" />
  <button className="sign-in-btn" onClick={handleSignIn}>Sign In</button>
        <div className="or-divider">OR</div>
        <button className="google-btn">Continue with Google</button>
  <div className="signup-link">Don't have an account? <button type="button" className="link-btn">Sign up</button></div>
      </div>
      <div className="login-actions">
        <button className="voice-support">🎤 Voice Support</button>
        <button className="sign-language">🤟 Sign Language</button>
      </div>
      <div className="emergency-report">
        <span className="emergency-link">🚨 Emergency Quick Report (No Login)</span>
      </div>
    </div>
  );
}

export default CitizenLogin;
