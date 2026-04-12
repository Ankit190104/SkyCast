import React, { useState, useEffect } from 'react';
import WeatherExtras from '../components/WeatherExtras';
import SearchBar from '../components/SearchBar';
import CurrentWeather from '../components/CurrentWeather';
import HourlyForecast from '../components/HourlyForecast';
import DailyForecast from '../components/DailyForecast';
import MapComponent from '../components/MapComponent';
import WeatherAlert from '../components/WeatherAlert';
import LoadingSkeleton from '../components/LoadingSkeleton';

import { getWeatherData, getCityName, getAirQuality } from '../services/api';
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
      const [weather, air] = await Promise.all([
        getWeatherData(lat, lon),
        getAirQuality(lat, lon)
      ]);

      const city = cityName || (await getCityName(lat, lon))?.name || 'Unknown';

      const combinedData = {
        ...weather,
        airQuality: air
      };

      setWeatherData(combinedData);
      setCityInfo({ name: city, country: '' });

      const isDay =
        weather.current.dt < weather.current.sunset &&
        weather.current.dt > weather.current.sunrise;

      setBackgroundClass(
        getWeatherBackground(weather.current.weather[0], isDay)
      );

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
        fetchWeather(
          pos.coords.latitude,
          pos.coords.longitude
        );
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

        <div className="mb-4">
          <SearchBar onSelect={handleCitySelect} />
        </div>

        <CurrentWeather
          data={weatherData}
          cityName={cityInfo.name}
        />
        <WeatherExtras 
  current={weatherData.current} 
  timezone={weatherData.timezone} 
  aqi={weatherData.aqi} 
/>

        <HourlyForecast hourly={weatherData.hourly} />

        <DailyForecast daily={weatherData.daily} />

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