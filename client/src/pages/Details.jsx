import React, { useState, useEffect } from 'react';
import { getWeatherData } from '../services/api';
import WeatherCharts from '../components/WeatherCharts';
import LoadingSkeleton from '../components/LoadingSkeleton';
import { useUnits } from '../context/UnitsContext';

const Details = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { units } = useUnits();

  useEffect(() => {
    // Get last searched location from localStorage or use default
    const lastLat = localStorage.getItem('lastLat') || '40.7128';
    const lastLon = localStorage.getItem('lastLon') || '-74.0060';
    getWeatherData(lastLat, lastLon).then(data => {
      setWeatherData(data);
      setLoading(false);
    });
  }, []);

  if (loading || !weatherData) return <LoadingSkeleton />;

  return (
    <div className="container py-4">
      <div className="glass-card p-4 mb-4">
        <h2 className="text-white mb-3">Detailed Weather Analysis</h2>
        <div className="row g-4">
          <div className="col-md-6">
            <div className="p-3 glass-card">
              <h5 className="text-white">🌡️ Temperature Details</h5>
              <p className="text-white-50">Min: {weatherData.daily[0].temp.min}°C | Max: {weatherData.daily[0].temp.max}°C</p>
              <p className="text-white-50">Morning: {weatherData.daily[0].temp.morn}°C | Evening: {weatherData.daily[0].temp.eve}°C</p>
            </div>
          </div>
          <div className="col-md-6">
            <div className="p-3 glass-card">
              <h5 className="text-white">💨 Wind Details</h5>
              <p className="text-white-50">Speed: {weatherData.current.wind_speed} m/s</p>
              <p className="text-white-50">Gust: {weatherData.current.wind_gust || 'N/A'} m/s</p>
              <p className="text-white-50">Direction: {weatherData.current.wind_deg}°</p>
            </div>
          </div>
          <div className="col-md-6">
            <div className="p-3 glass-card">
              <h5 className="text-white">💧 Humidity & Pressure</h5>
              <p className="text-white-50">Humidity: {weatherData.current.humidity}%</p>
              <p className="text-white-50">Pressure: {weatherData.current.pressure} hPa</p>
              <p className="text-white-50">Dew Point: {weatherData.current.dew_point}°C</p>
            </div>
          </div>
          <div className="col-md-6">
            <div className="p-3 glass-card">
              <h5 className="text-white">☀️ Sun & UV</h5>
              <p className="text-white-50">Sunrise: {new Date(weatherData.current.sunrise * 1000).toLocaleTimeString()}</p>
              <p className="text-white-50">Sunset: {new Date(weatherData.current.sunset * 1000).toLocaleTimeString()}</p>
              <p className="text-white-50">UV Index: {weatherData.current.uvi}</p>
            </div>
          </div>
        </div>
      </div>
      <WeatherCharts daily={weatherData.daily} />
    </div>
  );
};

export default Details;