import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import axios from 'axios';
import rateLimit from 'express-rate-limit';
import { getCache, setCache } from './cache.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: 'Too many requests, please try again later.'
});
app.use('/api/', limiter);

const OPENWEATHER_API_KEY = process.env.OPENWEATHER_API_KEY;

// Quick test route to verify API key works
app.get('/api/test-key', async (req, res) => {
  try {
    const test = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=London&appid=${OPENWEATHER_API_KEY}`
    );
    res.json({ valid: true, message: 'API key works' });
  } catch (error) {
    res.status(401).json({ valid: false, message: 'Invalid API key or no access' });
  }
});

// Search cities (geocoding)
app.get('/api/search', async (req, res) => {
  try {
    const { q } = req.query;
    if (!q || q.length < 2) return res.json([]);

    const cacheKey = `search_${q}`;
    const cached = getCache(cacheKey);
    if (cached) return res.json(cached);

    const response = await axios.get(
      `http://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(q)}&limit=5&appid=${OPENWEATHER_API_KEY}`
    );
    const suggestions = response.data.map(city => ({
      name: city.name,
      country: city.country,
      state: city.state,
      lat: city.lat,
      lon: city.lon
    }));
    setCache(cacheKey, suggestions, 300);
    res.json(suggestions);
  } catch (error) {
    console.error('Search error:', error);
    res.status(500).json({ error: 'Search failed' });
  }
});

// Main weather endpoint – uses free Current + Forecast APIs
app.get('/api/weather', async (req, res) => {
  try {
    const { lat, lon } = req.query;
    if (!lat || !lon) {
      return res.status(400).json({ error: 'Latitude and longitude required' });
    }

    const cacheKey = `weather_${lat}_${lon}`;
    const cached = getCache(cacheKey);
    if (cached) return res.json(cached);

    // 1. Current weather
    const currentRes = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${OPENWEATHER_API_KEY}`
    );
    const current = currentRes.data;

    // 2. 5-day forecast (3-hour intervals)
    const forecastRes = await axios.get(
      `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${OPENWEATHER_API_KEY}`
    );
    const forecastList = forecastRes.data.list;

    // Build hourly data (next 24 hours = 8 x 3h intervals)
    const hourly = forecastList.slice(0, 8).map(item => ({
      dt: item.dt,
      temp: item.main.temp,
      feels_like: item.main.feels_like,
      pressure: item.main.pressure,
      humidity: item.main.humidity,
      wind_speed: item.wind.speed,
      wind_deg: item.wind.deg,
      weather: item.weather,
      pop: item.pop || 0
    }));

    // Air Quality Index endpoint (free tier)
app.get('/api/air-quality', async (req, res) => {
  try {
    const { lat, lon } = req.query;
    if (!lat || !lon) {
      return res.status(400).json({ error: 'Latitude and longitude required' });
    }

    const cacheKey = `aqi_${lat}_${lon}`;
    const cached = getCache(cacheKey);
    if (cached) return res.json(cached);

    // OpenWeatherMap Air Pollution API (free)
    const response = await axios.get(
      `http://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${OPENWEATHER_API_KEY}`
    );

    const aqiData = {
      aqi: response.data.list[0].main.aqi,
      components: response.data.list[0].components,
      dt: response.data.list[0].dt
    };

    setCache(cacheKey, aqiData, 3600); // cache 1 hour
    res.json(aqiData);
  } catch (error) {
    console.error('AQI API error:', error.message);
    res.status(500).json({ error: 'Failed to fetch air quality data' });
  }
});

    // Build daily data (group by date)
    const dailyMap = new Map();
    forecastList.forEach(item => {
      const date = new Date(item.dt * 1000).toDateString();
      if (!dailyMap.has(date)) {
        dailyMap.set(date, {
          dt: item.dt,
          temp: { min: item.main.temp_min, max: item.main.temp_max, morn: item.main.temp, day: item.main.temp, eve: item.main.temp, night: item.main.temp },
          feels_like: { day: item.main.feels_like, night: item.main.feels_like, eve: item.main.feels_like, morn: item.main.feels_like },
          pressure: item.main.pressure,
          humidity: item.main.humidity,
          wind_speed: item.wind.speed,
          wind_deg: item.wind.deg,
          weather: item.weather,
          clouds: item.clouds.all,
          pop: item.pop || 0,
          rain: item.rain ? item.rain['3h'] : 0,
          uvi: 0  // Not available in free tier
        });
      } else {
        const existing = dailyMap.get(date);
        existing.temp.min = Math.min(existing.temp.min, item.main.temp_min);
        existing.temp.max = Math.max(existing.temp.max, item.main.temp_max);
        existing.pop = Math.max(existing.pop, item.pop || 0);
      }
    });
    const daily = Array.from(dailyMap.values()).slice(0, 7);

    // Build final response object (matching One Call structure)
    const weatherData = {
      current: {
        dt: current.dt,
        sunrise: current.sys.sunrise,
        sunset: current.sys.sunset,
        temp: current.main.temp,
        feels_like: current.main.feels_like,
        pressure: current.main.pressure,
        humidity: current.main.humidity,
        dew_point: current.main.temp - 2, // approximate
        uvi: 0,  // not available
        clouds: current.clouds.all,
        visibility: current.visibility,
        wind_speed: current.wind.speed,
        wind_deg: current.wind.deg,
        weather: current.weather
      },
      hourly,
      daily,
      alerts: [],  // not available in free tier
      lat: parseFloat(lat),
      lon: parseFloat(lon),
      timezone: forecastRes.data.city.timezone
    };

    setCache(cacheKey, weatherData, 600); // cache 10 minutes
    res.json(weatherData);
  } catch (error) {
    console.error('Weather API error:', error.message);
    if (error.response?.status === 401) {
      res.status(401).json({ error: 'Invalid API key or subscription plan' });
    } else {
      res.status(500).json({ error: 'Failed to fetch weather data' });
    }
  }
});

// Reverse geocoding for city name
app.get('/api/city', async (req, res) => {
  try {
    const { lat, lon } = req.query;
    const response = await axios.get(
      `http://api.openweathermap.org/geo/1.0/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${OPENWEATHER_API_KEY}`
    );
    if (response.data.length > 0) {
      res.json({ name: response.data[0].name, country: response.data[0].country });
    } else {
      res.json({ name: 'Unknown', country: '' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to get city name' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  // Optional: test API key on startup
  axios.get(`https://api.openweathermap.org/data/2.5/weather?q=London&appid=${OPENWEATHER_API_KEY}`)
    .then(() => console.log('✅ API key is valid'))
    .catch(() => console.error('❌ API key is invalid or has no access to free endpoints'));
});