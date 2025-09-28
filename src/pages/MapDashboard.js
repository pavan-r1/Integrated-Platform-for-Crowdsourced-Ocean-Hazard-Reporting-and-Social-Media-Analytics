import React from 'react';
import './MapDashboard.css';

export default function MapDashboard() {
  return (
    <div className="map-dashboard">
      <header className="map-dashboard-header">
        <h2>Map Dashboard</h2>
        <span className="map-dashboard-sub">Real-time hotspot visualization and AI predictions</span>
        <span className="live-updates">● Live Updates</span>
      </header>
      <div className="map-dashboard-filters">
        <button className="active">All Hotspots <span className="count">5</span></button>
        <button>Verified <span className="count">3</span></button>
        <button>Pending <span className="count">1</span></button>
        <button>AI Predicted <span className="count">1</span></button>
      </div>
      <div className="map-dashboard-main">
        <div className="map-dashboard-map" style={{ position: 'relative', minHeight: 350 }}>
          {/* Live Map Embed (e.g. Google Maps, Mapbox, or Leaflet) */}
          <div style={{ position: 'relative', width: '100%', height: 350 }}>
            <iframe
              title="Live Map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=77.1%2C28.6%2C77.3%2C28.8&layer=mapnik"
              width="100%"
              height="350"
              style={{ border: 0, borderRadius: '16px', width: '100%', height: '100%' }}
              allowFullScreen
            />
            {/* Hotspot markers overlay */}
            <div style={{ position: 'absolute', top: 40, left: 60 }}>
              <div className="hotspot-marker hotspot-critical">12</div>
            </div>
            <div style={{ position: 'absolute', top: 120, left: 180 }}>
              <div className="hotspot-marker hotspot-critical">23</div>
            </div>
            <div style={{ position: 'absolute', top: 100, left: 320 }}>
              <div className="hotspot-marker hotspot-critical">12</div>
            </div>
            <div style={{ position: 'absolute', top: 180, left: 420 }}>
              <div className="hotspot-marker hotspot-pending">8</div>
            </div>
            <div style={{ position: 'absolute', top: 260, left: 520 }}>
              <div className="hotspot-marker hotspot-ai">5</div>
            </div>
            <div className="map-dashboard-zoom" style={{ position: 'absolute', bottom: 16, left: 24, zIndex: 3 }}>Zoom: 10x</div>
          </div>
        </div>
        <div className="map-dashboard-legend">
          <div className="legend-title">Map Legend</div>
          <ul>
            <li><span className="legend-dot high-risk" /> Verified High Risk</li>
            <li><span className="legend-dot medium-risk" /> Verified Medium Risk</li>
            <li><span className="legend-dot pending" /> Pending Verification</li>
            <li><span className="legend-dot ai" /> AI Predicted</li>
            <li><span className="legend-dot cluster" /> Cluster (10+ reports)</li>
          </ul>
        </div>
        <div className="map-dashboard-hotspots">
          <div className="hotspots-title">Active Hotspots</div>
          <div className="hotspot-card critical">
            <div className="hotspot-location">Lajpat Nagar</div>
            <div className="hotspot-type">Flood</div>
            <div className="hotspot-reports">Reports: 23</div>
            <div className="hotspot-risk">Risk Level: <span className="critical">critical</span></div>
            <div className="hotspot-time">5 mins ago</div>
          </div>
          <div className="hotspot-card high">
            <div className="hotspot-location">Karol Bagh Market</div>
            <div className="hotspot-type">Fire</div>
            <div className="hotspot-reports">Reports: 12</div>
            <div className="hotspot-risk">Risk Level: <span className="high">high</span></div>
            <div className="hotspot-time">15 mins ago</div>
          </div>
          <div className="hotspot-card medium">
            <div className="hotspot-location">Rohini Sector 7</div>
            <div className="hotspot-type">Landslide</div>
            <div className="hotspot-reports">Reports: 8</div>
            <div className="hotspot-risk">Risk Level: <span className="medium">medium</span></div>
            <div className="hotspot-time">20 mins ago</div>
          </div>
        </div>
        <div className="map-dashboard-clusters">
          <div className="clusters-title">Regional Clusters</div>
          <div className="cluster-card high-risk">
            <div className="cluster-region">Central Delhi</div>
            <div className="cluster-reports">45 reports</div>
            <div className="cluster-risk">high risk</div>
          </div>
          <div className="cluster-card medium-risk">
            <div className="cluster-region">South Delhi</div>
            <div className="cluster-reports">32 reports</div>
            <div className="cluster-risk">medium risk</div>
          </div>
          <div className="cluster-card medium-risk">
            <div className="cluster-region">North Delhi</div>
            <div className="cluster-reports">28 reports</div>
            <div className="cluster-risk">medium risk</div>
          </div>
          <div className="cluster-card low-risk">
            <div className="cluster-region">East Delhi</div>
            <div className="cluster-reports">18 reports</div>
            <div className="cluster-risk">low risk</div>
          </div>
          <div className="cluster-card medium-risk">
            <div className="cluster-region">West Delhi</div>
            <div className="cluster-reports">23 reports</div>
            <div className="cluster-risk">medium risk</div>
          </div>
        </div>
        <div className="map-dashboard-ai">
          <div className="ai-title">AI Predictions</div>
          <div>High Risk Areas: <span className="ai-count">3</span></div>
          <div>Emerging Hotspots: <span className="ai-count">2</span></div>
          <div>Weather Impact: <span className="ai-count">High</span></div>
        </div>
      </div>
    </div>
  );
}
