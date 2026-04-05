import React, { useState, useEffect, useRef } from 'react';
import { searchCities } from '../services/api';

const SearchBar = ({ onSelect }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const searchRef = useRef();

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (query.length > 1) {
        const results = await searchCities(query);
        setSuggestions(results);
        setShowSuggestions(true);
      } else {
        setSuggestions([]);
        setShowSuggestions(false);
      }
    };
    const timeout = setTimeout(fetchSuggestions, 300);
    return () => clearTimeout(timeout);
  }, [query]);

  const handleSelect = (city) => {
    setQuery(`${city.name}, ${city.country}`);
    setShowSuggestions(false);
    onSelect(city);
  };

  const startVoiceSearch = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-US';
      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);
      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setQuery(transcript);
        setIsListening(false);
      };
      recognition.start();
    } else {
      alert('Voice search not supported in your browser');
    }
  };

  return (
    <div className="position-relative" ref={searchRef}>
      <div className="input-group glass-card p-1">
        <input
          type="text"
          className="form-control bg-transparent border-0 text-white"
          placeholder="Search city..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query.length > 1 && setShowSuggestions(true)}
        />
        <button className="btn btn-outline-light" onClick={startVoiceSearch}>
          🎤
        </button>
      </div>
      {showSuggestions && suggestions.length > 0 && (
        <div className="position-absolute w-100 mt-2 glass-card" style={{ zIndex: 1000, maxHeight: '300px', overflowY: 'auto' }}>
          {suggestions.map((city, idx) => (
            <div
              key={idx}
              className="p-3 text-white cursor-pointer hover-bg-light"
              onClick={() => handleSelect(city)}
              style={{ cursor: 'pointer', transition: 'background 0.2s' }}
              onMouseEnter={(e) => e.target.style.background = 'rgba(255,255,255,0.1)'}
              onMouseLeave={(e) => e.target.style.background = 'transparent'}
            >
              {city.name}, {city.state ? `${city.state}, ` : ''}{city.country}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;