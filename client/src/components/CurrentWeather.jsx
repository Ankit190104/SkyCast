import React from 'react';
import { useUnits } from '../context/UnitsContext';
import { useFavorites } from '../context/FavoritesContext';
import { getWeatherIcon, getUVIndexLevel, getAISummary } from '../utils/helpers';

const CurrentWeather = ({ data, cityName }) => {
  const { convertTemp, units } = useUnits();
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  const { current, daily } = data;
  const uvIndex = current.uvi;
  const uvInfo = getUVIndexLevel(uvIndex);
  const aiSummary = getAISummary(current.weather[0], current.temp);

  const locationKey = { lat: data.lat, lon: data.lon, name: cityName };
  const favorited = isFavorite(data.lat, data.lon);

  return (
    <div className="glass-card p-4 mb-4 animate-in">
      <div className="d-flex justify-content-between align-items-start flex-wrap">
        <div>
          <h2 className="text-white">{cityName}</h2>
          <p className="text-white-50">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
        <button
          className="btn btn-outline-light rounded-circle p-2"
          onClick={() => favorited ? removeFavorite(data.lat, data.lon) : addFavorite(locationKey)}
        >
          {favorited ? '❤️' : '🤍'}
        </button>
      </div>

      <div className="text-center my-4">
        <img src={getWeatherIcon(current.weather[0].icon)} alt="weather" width="100" />
        <div className="display-1 fw-bold text-white">{convertTemp(current.temp)}°{units}</div>
        <p className="text-white fs-4">{current.weather[0].description}</p>
        <p className="text-white-50">Feels like {convertTemp(current.feels_like)}°{units}</p>
      </div>

      <div className="row text-center g-3">
        <div className="col-6 col-md-3">
          <div className="p-3 glass-card">
            <div>💧 Humidity</div>
            <div className="fs-4 fw-bold">{current.humidity}%</div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="p-3 glass-card">
            <div>💨 Wind</div>
            <div className="fs-4 fw-bold">{current.wind_speed} m/s</div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="p-3 glass-card">
            <div>📊 Pressure</div>
            <div className="fs-4 fw-bold">{current.pressure} hPa</div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="p-3 glass-card">
            <div>☀️ UV Index</div>
            <div className="fs-4 fw-bold" style={{ color: uvInfo.color }}>{uvIndex} ({uvInfo.level})</div>
          </div>
        </div>
      </div>

      <div className="mt-4 p-3 glass-card text-center">
        <p className="text-white mb-0">✨ AI Weather Summary: {aiSummary}</p>
      </div>
    </div>
  );
};

export default CurrentWeather;