import React, { useState, useEffect } from 'react';

const WeatherAlert = ({ alerts }) => {
  const [show, setShow] = useState(true);

  useEffect(() => {
    if (alerts && alerts.length > 0) {
      // Show browser notification if supported
      if (Notification.permission === 'granted') {
        alerts.forEach(alert => {
          new Notification('Weather Alert', { body: alert.event, icon: '/vite.svg' });
        });
      } else if (Notification.permission !== 'denied') {
        Notification.requestPermission();
      }
    }
  }, [alerts]);

  if (!alerts || alerts.length === 0 || !show) return null;

  return (
    <div className="alert alert-warning position-fixed top-0 start-50 translate-middle-x mt-5 shadow-lg" style={{ zIndex: 2000, maxWidth: '90%' }} role="alert">
      <div className="d-flex justify-content-between align-items-center">
        <div>
          <strong>⚠️ Weather Alert</strong>
          <div>{alerts[0].event}</div>
          <small>{alerts[0].description}</small>
        </div>
        <button className="btn-close" onClick={() => setShow(false)}></button>
      </div>
    </div>
  );
};

export default WeatherAlert;