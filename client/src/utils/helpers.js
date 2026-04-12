export const getWeatherBackground = (condition, isDay) => {
  const main = condition?.main?.toLowerCase() || '';
  if (main.includes('clear')) return isDay ? 'bg-sunny' : 'bg-night';
  if (main.includes('rain') || main.includes('drizzle')) return 'bg-rain';
  if (main.includes('cloud')) return 'bg-clouds';
  if (main.includes('snow')) return 'bg-snow';
  return 'bg-sunny';
};

export const getWeatherIcon = (iconCode) => {
  return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
};

export const getUVIndexLevel = (uvi) => {
  if (uvi <= 2) return { level: 'Low', color: '#00ff00' };
  if (uvi <= 5) return { level: 'Moderate', color: '#ffff00' };
  if (uvi <= 7) return { level: 'High', color: '#ff9900' };
  if (uvi <= 10) return { level: 'Very High', color: '#ff0000' };
  return { level: 'Extreme', color: '#9900ff' };
};

export const getMoonPhase = (timestamp) => {
  // Lunar cycle is 29.53 days
  const lunarCycle = 29.53058867;
  const newMoonDate = new Date(2000, 0, 6, 18, 14); // known new moon
  const date = new Date(timestamp * 1000);
  const diffDays = (date - newMoonDate) / (1000 * 3600 * 24);
  const phase = (diffDays % lunarCycle) / lunarCycle;
  
  if (phase < 0.03) return { name: 'New Moon', emoji: '🌑', illumination: 0 };
  if (phase < 0.25) return { name: 'Waxing Crescent', emoji: '🌒', illumination: phase * 4 };
  if (phase < 0.5) return { name: 'First Quarter', emoji: '🌓', illumination: 0.5 };
  if (phase < 0.75) return { name: 'Waxing Gibbous', emoji: '🌔', illumination: phase * 2 - 0.5 };
  if (phase < 0.97) return { name: 'Waning Gibbous', emoji: '🌖', illumination: 2 - phase * 2 };
  if (phase < 1) return { name: 'Waning Crescent', emoji: '🌘', illumination: (1 - phase) * 4 };
  return { name: 'New Moon', emoji: '🌑', illumination: 0 };
};

export const getAISummary = (weather, temp) => {
  const condition = weather?.main?.toLowerCase() || '';
  if (condition.includes('clear') && temp > 20) return "☀️ Perfect weather for outdoor activities!";
  if (condition.includes('rain')) return "🌧️ Don't forget your umbrella today!";
  if (condition.includes('cloud')) return "☁️ Mild conditions, great for a walk.";
  if (temp < 10) return "❄️ Chilly outside, bundle up warmly!";
  if (temp > 30) return "🔥 Very hot! Stay hydrated and avoid peak sun.";
  return "🌈 Enjoy your day!";
};