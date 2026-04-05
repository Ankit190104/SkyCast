import React, { useState, useEffect } from 'react';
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

  const fetchWeather = async (lat, lon, cityName = null) => {
    setLoading(true);
    try {
      const data = await getWeatherData(lat, lon);
      setWeatherData(data);
      
      let name = cityName;
      if (!name) {
        const city = await getCityName(lat, lon);
        name = city.name;
      }
      setCityInfo({ name, country: '' });
      
      const isDay = data.current.dt < data.current.sunset && data.current.dt > data.current.sunrise;
      setBackgroundClass(getWeatherBackground(data.current.weather[0], isDay));
    } catch (error) {
      console.error('Error fetching weather:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fetchWeather(position.coords.latitude, position.coords.longitude);
        },
        (error) => {
          console.error('Geolocation error:', error);
          fetchWeather(40.7128, -74.0060, 'New York'); // Default city
        }
      );
    } else {
      fetchWeather(40.7128, -74.0060, 'New York');
    }
  }, []);

  const handleCitySelect = (city) => {
    fetchWeather(city.lat, city.lon, city.name);
  };

  if (loading || !weatherData) return <LoadingSkeleton />;

  return (
    <div className={backgroundClass} style={{ minHeight: '100vh', paddingTop: '20px' }}>
      <WeatherAlert alerts={weatherData.alerts} />
      <div className="container py-4">
        <div className="mb-4">
          <SearchBar onSelect={handleCitySelect} />
        </div>
        <CurrentWeather data={weatherData} cityName={cityInfo.name} />
        <HourlyForecast hourly={weatherData.hourly} />
        <DailyForecast daily={weatherData.daily} />
        <MapComponent lat={weatherData.lat} lon={weatherData.lon} cityName={cityInfo.name} />
      </div>
    </div>
  );
};

export default Home;