import React from 'react';
import { useUnits } from '../context/UnitsContext';
import { getWeatherIcon } from '../utils/helpers';

const HourlyForecast = ({ hourly }) => {
  const { convertTemp, units } = useUnits();

  return (
    <div className="glass-card p-4 mb-4">
      <h4 className="text-white mb-3">⏱️ Hourly Forecast</h4>
      <div className="d-flex overflow-auto" style={{ gap: '1rem', paddingBottom: '10px' }}>
        {hourly.slice(0, 24).map((hour, idx) => (
          <div key={idx} className="text-center flex-shrink-0" style={{ minWidth: '80px' }}>
            <p className="text-white-50 mb-1">
              {new Date(hour.dt * 1000).toLocaleTimeString('en-US', { hour: 'numeric' })}
            </p>
            <img src={getWeatherIcon(hour.weather[0].icon)} alt="weather" width="40" />
            <p className="text-white fw-bold mb-1">{convertTemp(hour.temp)}°</p>
            <p className="text-white-50 small">💧 {Math.round(hour.pop * 100)}%</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HourlyForecast;