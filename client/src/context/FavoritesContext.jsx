import React, { createContext, useState, useContext, useEffect } from 'react';

const FavoritesContext = createContext();

export const useFavorites = () => useContext(FavoritesContext);

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favorites');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  const addFavorite = (city) => {
    if (!favorites.find(f => f.lat === city.lat && f.lon === city.lon)) {
      setFavorites([...favorites, city]);
    }
  };

  const removeFavorite = (lat, lon) => {
    setFavorites(favorites.filter(f => !(f.lat === lat && f.lon === lon)));
  };

  const isFavorite = (lat, lon) => {
    return favorites.some(f => f.lat === lat && f.lon === lon);
  };

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};