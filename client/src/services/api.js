import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || '/api';

export const searchCities = async (query) => {
  const response = await axios.get(`${API_BASE}/search`, { params: { q: query } });
  return response.data;
};

export const getWeatherData = async (lat, lon) => {
  const response = await axios.get(`${API_BASE}/weather`, { params: { lat, lon } });
  return response.data;
};

export const getCityName = async (lat, lon) => {
  const response = await axios.get(`${API_BASE}/city`, { params: { lat, lon } });
  return response.data;
};

export const getAirQuality = async (lat, lon) => {
  const response = await axios.get(`${API_BASE}/air-quality`, { params: { lat, lon } });
  return response.data;
};