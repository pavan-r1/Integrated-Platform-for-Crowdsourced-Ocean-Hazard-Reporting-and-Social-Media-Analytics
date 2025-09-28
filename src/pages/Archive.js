import React from 'react';
import './Archive.css';

export default function Archive() {
  return (
    <div className="archive-dashboard">
      <header className="archive-header">
        <h2>Reports Archive</h2>
        <span className="archive-sub">Historical disaster reports and analytics</span>
        <div className="archive-export">
          <button>Export CSV</button>
          <button>Export PDF</button>
          <button>Export Excel</button>
        </div>
      </header>
      <div className="archive-cards">
        <div className="archive-card total-reports">
          <div className="archive-card-title">Total Reports</div>
          <div className="archive-card-value">1,247</div>
          <div className="archive-card-desc">+12 this month</div>
        </div>
        <div className="archive-card verified-reports">
          <div className="archive-card-title">Verified Reports</div>
          <div className="archive-card-value">1,089</div>
          <div className="archive-card-desc">87.3% success rate</div>
        </div>
        <div className="archive-card rejected-reports">
          <div className="archive-card-title">Rejected Reports</div>
          <div className="archive-card-value">158</div>
          <div className="archive-card-desc">12.7% rejection rate</div>
        </div>
        <div className="archive-card avg-response">
          <div className="archive-card-title">Avg Response Time</div>
          <div className="archive-card-value">4.2 min</div>
          <div className="archive-card-desc">0.4 min improvement</div>
        </div>
      </div>
      <div className="archive-search">
        <input type="text" placeholder="Search by report ID, type, or location..." />
        <div className="archive-filters">
          <button>Today</button>
          <button>Week</button>
          <button className="active">Month</button>
          <button>All Status</button>
          <button>Verified</button>
          <button>Rejected</button>
        </div>
      </div>
      <div className="archive-main">
        <div className="archive-records">
          <div className="archive-records-title">Archive Records (5)</div>
          <table className="archive-table">
            <thead>
              <tr>
                <th>Report ID</th>
                <th>Type & Location</th>
                <th>Date</th>
                <th>Status</th>
                <th>Response Time</th>
                <th>Outcome</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>DR2024001</td>
                <td><span className="archive-type flood">Flood</span> Yamuna River, Delhi</td>
                <td>1/9/2024</td>
                <td><span className="archive-status verified">Verified</span></td>
                <td>3.2 min<br /><span className="archive-team">Delhi Flood Control Room</span></td>
                <td>Emergency response deployed successfully</td>
              </tr>
              <tr>
                <td>DR2024002</td>
                <td><span className="archive-type fire">Fire</span> Chandni Chowk Market</td>
                <td>2/9/2024</td>
                <td><span className="archive-status verified">Verified</span></td>
                <td>2.8 min<br /><span className="archive-team">Fire Department</span></td>
                <td>Fire contained within 45 minutes</td>
              </tr>
              <tr>
                <td>DR2024003</td>
                <td><span className="archive-type landslide">Landslide</span> Kashmere Gate Metro</td>
                <td>3/9/2024</td>
                <td><span className="archive-status verified">Verified</span></td>
                <td>5.1 min<br /><span className="archive-team">DMRC Safety Team</span></td>
                <td>Area cordoned off, repairs initiated</td>
              </tr>
              <tr>
                <td>DR2024004</td>
                <td><span className="archive-type accident">Accident</span> NH-1 Bypass</td>
                <td>4/9/2024</td>
                <td><span className="archive-status verified">Verified</span></td>
                <td>4.5 min<br /><span className="archive-team">Traffic Police</span></td>
                <td>Traffic diverted, incident cleared</td>
              </tr>
              <tr>
                <td>DR2024005</td>
                <td><span className="archive-type fire">Fire</span> Connaught Place</td>
                <td>5/9/2024</td>
                <td><span className="archive-status rejected">Rejected</span></td>
                <td>6.2 min<br /><span className="archive-team">Fire Department</span></td>
                <td>False alarm - cooking smoke misidentified</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="archive-side">
          <div className="archive-disaster-types">
            <div className="archive-disaster-title">Disaster Types</div>
            <ul>
              <li>Flood <span className="archive-bar flood" style={{width: '70%'}} /> 456</li>
              <li>Fire <span className="archive-bar fire" style={{width: '55%'}} /> 334</li>
              <li>Accident <span className="archive-bar accident" style={{width: '45%'}} /> 267</li>
              <li>Landslide <span className="archive-bar landslide" style={{width: '22%'}} /> 134</li>
              <li>Other <span className="archive-bar other" style={{width: '10%'}} /> 56</li>
            </ul>
          </div>
          <div className="archive-performance">
            <div className="archive-performance-title">Performance Metrics</div>
            <div>Avg Verification Time: <span>2.1 min</span></div>
            <div>False Report Rate: <span>12.7%</span></div>
            <div>Emergency Response: <span>98.2%</span></div>
            <div>Citizen Satisfaction: <span>4.6/5</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
