import React, { createContext, useState, useContext, useEffect } from 'react';

const UnitsContext = createContext();

export const useUnits = () => useContext(UnitsContext);

export const UnitsProvider = ({ children }) => {
  const [units, setUnits] = useState(() => {
    const saved = localStorage.getItem('units');
    return saved || 'C';
  });

  useEffect(() => {
    localStorage.setItem('units', units);
  }, [units]);

  const convertTemp = (celsius) => {
    if (units === 'F') return (celsius * 9/5 + 32).toFixed(1);
    return celsius.toFixed(1);
  };

  return (
    <UnitsContext.Provider value={{ units, setUnits, convertTemp }}>
      {children}
    </UnitsContext.Provider>
  );
};