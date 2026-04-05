import React from 'react';
import { useUnits } from '../context/UnitsContext';
import { getWeatherIcon } from '../utils/helpers';

const DailyForecast = ({ daily }) => {
  const { convertTemp, units } = useUnits();

  return (
    <div className="glass-card p-4 mb-4">
      <h4 className="text-white mb-3">📅 7-Day Forecast</h4>
      <div className="row g-3">
        {daily.map((day, idx) => (
          <div key={idx} className="col-12">
            <div className="d-flex justify-content-between align-items-center p-3 glass-card">
              <div className="d-flex align-items-center gap-3">
                <div style={{ width: '100px' }}>
                  {idx === 0 ? 'Today' : new Date(day.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' })}
                </div>
                <img src={getWeatherIcon(day.weather[0].icon)} alt="weather" width="40" />
                <div className="text-white">{day.weather[0].description}</div>
              </div>
              <div className="d-flex gap-3">
                <span className="text-white-50">{convertTemp(day.temp.min)}°</span>
                <span className="text-white fw-bold">{convertTemp(day.temp.max)}°</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DailyForecast;