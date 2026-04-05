import React, { useEffect, useRef } from 'react';
import L from 'leaflet';

const MapComponent = ({ lat, lon, cityName }) => {
  const mapRef = useRef(null);
  const containerId = `map-${lat}-${lon}`; // unique ID per location

  useEffect(() => {
    // Clean up previous map instance if it exists
    if (mapRef.current) {
      mapRef.current.remove();
      mapRef.current = null;
    }

    // Create new map
    const map = L.map(containerId).setView([lat, lon], 10);
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
    }).addTo(map);

    L.marker([lat, lon])
      .addTo(map)
      .bindPopup(`<b>${cityName}</b>`)
      .openPopup();

    mapRef.current = map;

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [lat, lon, cityName]);

  return <div id={containerId} style={{ height: '400px', borderRadius: '24px', overflow: 'hidden' }} className="glass-card"></div>;
};

export default MapComponent;