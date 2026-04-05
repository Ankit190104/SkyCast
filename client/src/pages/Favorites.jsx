import React, { useState } from 'react';
import { useFavorites } from '../context/FavoritesContext';
import { getWeatherData, getCityName } from '../services/api';
import CurrentWeather from '../components/CurrentWeather';
import LoadingSkeleton from '../components/LoadingSkeleton';

const Favorites = () => {
  const { favorites, removeFavorite } = useFavorites();
  const [selectedCity, setSelectedCity] = useState(null);
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);

  const loadCityWeather = async (city) => {
    setLoading(true);
    try {
      const data = await getWeatherData(city.lat, city.lon);
      setWeatherData(data);
      setSelectedCity(city);
    } catch (error) {
      console.error('Error loading city weather:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSkeleton />;

  return (
    <div className="container py-4">
      <div className="glass-card p-4 mb-4">
        <h2 className="text-white mb-3">⭐ Favorite Locations</h2>
        <div className="row g-3">
          {favorites.map((city, idx) => (
            <div key={idx} className="col-md-4">
              <div className="glass-card p-3 text-center">
                <h5 className="text-white">{city.name}</h5>
                <div className="d-flex gap-2 justify-content-center mt-2">
                  <button className="btn btn-sm btn-outline-light" onClick={() => loadCityWeather(city)}>
                    View
                  </button>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => removeFavorite(city.lat, city.lon)}>
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
          {favorites.length === 0 && (
            <div className="text-center text-white-50 p-5">
              No favorite cities yet. Add some from the home page!
            </div>
          )}
        </div>
      </div>

      {weatherData && selectedCity && (
        <CurrentWeather data={weatherData} cityName={selectedCity.name} />
      )}
    </div>
  );
};

export default Favorites;