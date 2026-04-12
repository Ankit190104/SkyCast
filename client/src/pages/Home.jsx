import React, { useState, useEffect } from 'react';
import WeatherExtras from '../components/WeatherExtras';
import SearchBar from '../components/SearchBar';
import CurrentWeather from '../components/CurrentWeather';
import HourlyForecast from '../components/HourlyForecast';
import DailyForecast from '../components/DailyForecast';
import MapComponent from '../components/MapComponent';
import WeatherAlert from '../components/WeatherAlert';
import LoadingSkeleton from '../components/LoadingSkeleton';

import { getWeatherData, getCityName } from '../services/api';
import { getWeatherBackground } from '../utils/helpers';

const Home = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cityInfo, setCityInfo] = useState({ name: 'Loading...', country: '' });
  const [backgroundClass, setBackgroundClass] = useState('bg-sunny');

  // ================= WEATHER FETCH =================
  const fetchWeather = async (lat, lon, cityName = null) => {
    setLoading(true);

    try {
      // ❌ Removed air quality (fixes 404 error)
      const weather = await getWeatherData(lat, lon);

      const city =
        cityName || (await getCityName(lat, lon))?.name || 'Unknown';

      setWeatherData(weather);
      setCityInfo({ name: city, country: '' });

      // Safe weather condition access
      const condition = weather.current?.weather?.[0];

      const isDay =
        weather.current.dt > weather.current.sunrise &&
        weather.current.dt < weather.current.sunset;

      setBackgroundClass(getWeatherBackground(condition, isDay));
    } catch (error) {
      console.error('Weather fetch error:', error);
    } finally {
      setLoading(false);
    }
  };

  // ================= GEOLOCATION =================
  useEffect(() => {
    if (!navigator.geolocation) {
      fetchWeather(40.7128, -74.0060, 'New York');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        fetchWeather(pos.coords.latitude, pos.coords.longitude);
      },
      () => {
        fetchWeather(40.7128, -74.0060, 'New York');
      }
    );
  }, []);

  // ================= CITY SEARCH =================
  const handleCitySelect = (city) => {
    fetchWeather(city.lat, city.lon, city.name);
  };

  // ================= LOADING =================
  if (loading || !weatherData) {
    return <LoadingSkeleton />;
  }

  // ================= UI =================
  return (
    <div
      className={backgroundClass}
      style={{ minHeight: '100vh', paddingTop: '20px' }}
    >
      <WeatherAlert alerts={weatherData.alerts} />

      <div className="container py-4">
        {/* SEARCH */}
        <div className="mb-4">
          <SearchBar onSelect={handleCitySelect} />
        </div>

        {/* CURRENT WEATHER */}
        <CurrentWeather
          data={weatherData}
          cityName={cityInfo.name}
        />

        {/* EXTRAS (FIXED: no AQI crash) */}
        <WeatherExtras
          current={weatherData.current}
          timezone={weatherData.timezone}
          aqi={null}   // ⚠️ removed air quality (prevents 404 issues)
        />

        {/* HOURLY */}
        <HourlyForecast hourly={weatherData.hourly} />

        {/* DAILY */}
        <DailyForecast daily={weatherData.daily} />

        {/* MAP */}
        <MapComponent
          lat={weatherData.lat}
          lon={weatherData.lon}
          cityName={cityInfo.name}
        />
      </div>
    </div>
  );
};

export default Home;