import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { useUnits } from '../context/UnitsContext';

const Settings = () => {
  const { darkMode, setDarkMode } = useTheme();
  const { units, setUnits } = useUnits();

  return (
    <div className="container py-4">
      <div className="glass-card p-4 mb-4">
        <h2 className="text-white mb-4">⚙️ Settings</h2>
        
        <div className="mb-4">
          <label className="text-white d-block mb-2">🌙 Dark Mode</label>
          <div className="form-check form-switch">
            <input
              className="form-check-input"
              type="checkbox"
              checked={darkMode}
              onChange={() => setDarkMode(!darkMode)}
              style={{ cursor: 'pointer' }}
            />
            <label className="form-check-label text-white-50">{darkMode ? 'Enabled' : 'Disabled'}</label>
          </div>
        </div>

        <div className="mb-4">
          <label className="text-white d-block mb-2">🌡️ Temperature Units</label>
          <div className="d-flex gap-3">
            <button
              className={`btn ${units === 'C' ? 'btn-light' : 'btn-outline-light'}`}
              onClick={() => setUnits('C')}
            >
              Celsius (°C)
            </button>
            <button
              className={`btn ${units === 'F' ? 'btn-light' : 'btn-outline-light'}`}
              onClick={() => setUnits('F')}
            >
              Fahrenheit (°F)
            </button>
          </div>
        </div>

        <div className="p-3 glass-card">
          <h5 className="text-white">📱 PWA Installation</h5>
          <p className="text-white-50">You can install this app on your device for a native-like experience.</p>
          <button className="btn btn-outline-light" onClick={() => alert('Use browser\'s "Install App" or "Add to Home Screen" option')}>
            Install App
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;