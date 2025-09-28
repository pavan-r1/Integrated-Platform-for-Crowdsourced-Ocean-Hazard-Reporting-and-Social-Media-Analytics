import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './NGOLogin.css';

export default function NGOLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add authentication logic here
    setTimeout(() => navigate('/ngo-dashboard'), 500);
  };

  return (
    <div className="ngo-login-container">
      <div className="ngo-login-header">
        <div className="ngo-login-icon">❗</div>
        <h1 className="ngo-login-title">Disaster Control Center</h1>
        <div className="ngo-login-sub">NGO Moderator Dashboard</div>
        <button className="ngo-login-system-btn">Emergency Response System</button>
        <button className="ngo-login-lang-btn">🌐 Select Language</button>
      </div>
      <form className="ngo-login-form" onSubmit={handleSubmit}>
        <div className="ngo-login-form-title">Secure Login</div>
        <div className="ngo-login-form-desc">Access restricted to authorized NGO personnel only</div>
        <div className="ngo-login-field">
          <span className="ngo-login-field-icon">👤</span>
          <input
            type="text"
            placeholder="Enter your username"
            value={username}
            onChange={e => setUsername(e.target.value)}
            required
          />
        </div>
        <div className="ngo-login-field">
          <span className="ngo-login-field-icon">🔒</span>
          <input
            type={showPassword ? 'text' : 'password'}
            placeholder="Enter your password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
          <button type="button" className="ngo-login-eye" onClick={() => setShowPassword(s => !s)}>
            {showPassword ? '🙈' : '👁️'}
          </button>
        </div>
        <button type="submit" className="ngo-login-submit">Access Dashboard</button>
        <div className="ngo-login-demo-row">
          <span className="ngo-login-demo-title">Demo Access</span>
          <div className="ngo-login-demo-btns">
            <div className="ngo-login-demo-btn admin">Demo Admin<br/><span>admin / demo123</span></div>
            <div className="ngo-login-demo-btn moderator">Demo Moderator<br/><span>mod / demo123</span></div>
          </div>
        </div>
        <div className="ngo-login-forgot">Forgot password? Contact IT Support</div>
      </form>
      <div className="ngo-login-security">
        <div className="ngo-login-security-title">⚠️ Security Notice</div>
        <ul className="ngo-login-security-list">
          <li>All access is logged and monitored</li>
          <li>Use only for official disaster response activities</li>
          <li>Report any suspicious activity immediately</li>
        </ul>
      </div>
      <div className="ngo-login-footer">Emergency Response Coordination Center</div>
    </div>
  );
}
