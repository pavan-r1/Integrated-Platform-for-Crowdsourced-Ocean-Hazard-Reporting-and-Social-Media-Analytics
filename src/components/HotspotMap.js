import React from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

const hotspots = [
  {
    id: 1,
    position: [28.6139, 77.2090], // Delhi
    risk: 'Emergency',
    reports: 5,
    description: 'Flood in Lajpat Nagar',
  },
  {
    id: 2,
    position: [28.6517, 77.2219], // Karol Bagh
    risk: 'Moderate',
    reports: 3,
    description: 'Fire in Karol Bagh',
  },
  {
    id: 3,
    position: [28.7500, 77.0500], // Rohini
    risk: 'Low',
    reports: 2,
    description: 'Landslide in Rohini Sector 7',
  },
  {
    id: 4,
    position: [28.6000, 77.0300], // Dwarka
    risk: 'Moderate',
    reports: 4,
    description: 'Waterlogging in Dwarka',
  },
];

const riskColors = {
  Emergency: '#e11d48',
  Moderate: '#f59e42',
  Low: '#22c55e',
};

function HotspotMap() {
  return (
    <div className="hotspot-map" style={{ height: '400px', width: '100%', marginTop: 16 }}>
      <h2>Hotspot Map</h2>
      <MapContainer center={[28.6139, 77.2090]} zoom={11} style={{ height: '350px', width: '100%' }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {hotspots.map(hotspot => (
          <CircleMarker
            key={hotspot.id}
            center={hotspot.position}
            radius={18}
            color={riskColors[hotspot.risk]}
            fillColor={riskColors[hotspot.risk]}
            fillOpacity={0.7}
            stroke={true}
          >
            <Popup>
              <strong>{hotspot.risk} Risk</strong><br />
              {hotspot.description}<br />
              Reports: {hotspot.reports}
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>
      <div style={{ marginTop: 12 }}>
        <span style={{ color: riskColors['Emergency'], fontWeight: 600 }}>● Emergency</span>{' '}
        <span style={{ color: riskColors['Moderate'], fontWeight: 600 }}>● Moderate</span>{' '}
        <span style={{ color: riskColors['Low'], fontWeight: 600 }}>● Low</span>
      </div>
    </div>
  );
}

export default HotspotMap;
