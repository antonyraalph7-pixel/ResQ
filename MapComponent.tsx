import React, { useEffect, useMemo, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import { Location } from '../types';
import L from 'leaflet';

// Fix for default Leaflet marker icons not showing in React
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

interface MapComponentProps {
  center: Location;
  markers?: { position: Location; popup?: string; type?: 'ambulance' | 'citizen' }[];
  zoom?: number;
  route?: { origin: Location; destination: Location } | null;
  onEta?: (etaText: string | null) => void;
}

// Helper to update map center when props change
const MapUpdater: React.FC<{ center: Location; zoom: number }> = ({ center, zoom }) => {
  const map = useMap();
  useEffect(() => {
    map.setView([center.lat, center.lng], zoom);
  }, [center, zoom, map]);
  return null;
};

export const MapComponent: React.FC<MapComponentProps> = ({
  center,
  markers = [],
  zoom = 13,
  route = null,
  onEta,
}) => {
  // Default to Tamil Nadu (Chennai) if 0,0 provided
  const mapCenter = useMemo(() => {
    if (center.lat === 0 && center.lng === 0) {
      return { lat: 13.0827, lng: 80.2707 }; // Chennai
    }
    return center;
  }, [center]);

  // Leaflet doesn't have built-in routing without plugin, so we calculate simple distance for ETA
  useEffect(() => {
    if (route) {
      // Simple Haversine estimate or assumed speed
      const distKm = getDistance(route.origin, route.destination);
      const speedKmH = 40; // Avg city speed
      const timeH = distKm / speedKmH;
      const timeMin = Math.round(timeH * 60);
      onEta?.(`${timeMin} mins`);
    } else {
      onEta?.(null);
    }
  }, [route, onEta]);

  const getDistance = (p1: Location, p2: Location) => {
    const R = 6371; // Radius of the earth in km
    const dLat = deg2rad(p2.lat - p1.lat);
    const dLon = deg2rad(p2.lng - p1.lng);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(deg2rad(p1.lat)) * Math.cos(deg2rad(p2.lat)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const deg2rad = (deg: number) => deg * (Math.PI / 180);

  return (
    <div className="h-full w-full z-0 relative">
      <MapContainer
        center={[mapCenter.lat, mapCenter.lng]}
        zoom={zoom}
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={true}
      >
        <MapUpdater center={mapCenter} zoom={zoom} />

        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {markers.map((m, idx) => (
          <Marker key={idx} position={[m.position.lat, m.position.lng]}>
            {m.popup && <Popup>{m.popup}</Popup>}
          </Marker>
        ))}

        {route && (
          <Polyline
            positions={[
              [route.origin.lat, route.origin.lng],
              [route.destination.lat, route.destination.lng]
            ]}
            color="blue"
            dashArray="10, 10"
          />
        )}
      </MapContainer>
    </div>
  );
};
