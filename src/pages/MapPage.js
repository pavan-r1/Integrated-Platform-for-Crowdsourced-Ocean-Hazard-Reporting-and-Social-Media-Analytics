import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

export default function MapPage() {
  return (
    <div style={{ padding: 24 }}>
      <h2 style={{ marginBottom: 16 }}>Map</h2>
      <MapContainer center={[28.6139, 77.2090]} zoom={12} style={{ height: 400, width: '100%', borderRadius: 12 }}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />
        <Marker position={[28.6139, 77.2090]}>
          <Popup>New Delhi, India</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}
