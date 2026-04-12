import React from 'react';
import { useUnits } from '../context/UnitsContext';
import { getMoonPhase } from '../utils/helpers';

const WeatherExtras = ({ current, timezone, aqi }) => {
  const { units } = useUnits();
  const moonPhase = getMoonPhase(current.dt);
  
  // AQI description
  const getAQIInfo = (aqiValue) => {
    const levels = {
      1: { label: 'Good', color: '#00e400', advice: 'Great air quality!' },
      2: { label: 'Fair', color: '#ffff00', advice: 'Sensitive groups may reduce outdoor activity.' },
      3: { label: 'Moderate', color: '#ff7e00', advice: 'Limit prolonged outdoor exertion.' },
      4: { label: 'Poor', color: '#ff0000', advice: 'Avoid outdoor activities.' },
      5: { label: 'Very Poor', color: '#8f3f97', advice: 'Stay indoors with air purifier.' }
    };
    return levels[aqiValue] || levels[1];
  };

  // Weather recommendation
  const getRecommendation = () => {
    const temp = current.temp;
    const humidity = current.humidity;
    const wind = current.wind_speed;
    const condition = current.weather[0].main.toLowerCase();
    
    if (condition.includes('rain')) return '🌧️ Rain expected. Bring an umbrella!';
    if (condition.includes('thunderstorm')) return '⚡ Thunderstorm! Stay indoors.';
    if (temp > 30) return '🥵 Very hot. Stay hydrated and avoid sun.';
    if (temp < 0) return '❄️ Freezing! Wear warm layers.';
    if (humidity > 80) return '💨 High humidity. Feels sticky.';
    if (wind > 10) return '💨 Windy. Hold onto your hat!';
    if (temp > 20 && temp < 25) return '🌸 Perfect weather for a walk.';
    return '🌤️ Enjoy your day!';
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Weather Update',
          text: `Current temperature: ${current.temp}°${units}. ${current.weather[0].description}.`,
          url: window.location.href
        });
      } catch (err) {
        console.log('Share cancelled');
      }
    } else {
      alert('Share not supported on this browser');
    }
  };

  const aqiInfo = aqi ? getAQIInfo(aqi.aqi) : null;

  return (
    <div className="glass-card p-4 mb-4">
      <div className="row g-3">
        {/* Air Quality */}
        <div className="col-md-3">
          <div className="p-3 glass-card text-center">
            <div>🌫️ Air Quality</div>
            {aqiInfo ? (
              <>
                <div className="fs-3 fw-bold" style={{ color: aqiInfo.color }}>{aqiInfo.label}</div>
                <small className="text-white-50">{aqiInfo.advice}</small>
              </>
            ) : (
              <div className="text-white-50">Unavailable</div>
            )}
          </div>
        </div>

        {/* Sunrise / Sunset */}
        <div className="col-md-3">
          <div className="p-3 glass-card text-center">
            <div>🌅 Sunrise</div>
            <div className="fs-5 fw-bold">{new Date(current.sunrise * 1000).toLocaleTimeString()}</div>
            <div>🌇 Sunset</div>
            <div className="fs-5 fw-bold">{new Date(current.sunset * 1000).toLocaleTimeString()}</div>
          </div>
        </div>

        {/* Moon Phase */}
        <div className="col-md-3">
          <div className="p-3 glass-card text-center">
            <div>🌙 Moon Phase</div>
            <div className="fs-2">{moonPhase.emoji}</div>
            <div className="fw-bold">{moonPhase.name}</div>
            <small className="text-white-50">Illumination: {Math.round(moonPhase.illumination * 100)}%</small>
          </div>
        </div>

        {/* Share Button */}
        <div className="col-md-3">
          <div className="p-3 glass-card text-center">
            <div>📤 Share Weather</div>
            <button className="btn btn-outline-light mt-2" onClick={handleShare}>
              Share Now
            </button>
          </div>
        </div>
      </div>

      {/* Recommendation */}
      <div className="mt-4 p-3 glass-card text-center">
        <div className="text-white fw-bold">✨ Smart Recommendation</div>
        <div className="text-white-50">{getRecommendation()}</div>
      </div>
    </div>
  );
};

export default WeatherExtras;