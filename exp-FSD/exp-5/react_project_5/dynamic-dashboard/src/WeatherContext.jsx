import { createContext, useState, useContext } from 'react';

// 1. Create the Context (Notice the 'export' keyword here!)
export const WeatherContext = createContext();

// 2. Create the Provider Component
export function WeatherProvider({ children }) {
  const [theme, setTheme] = useState('dark');
  const [unit, setUnit] = useState('metric'); // 'metric' for Celsius, 'imperial' for Fahrenheit

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const toggleUnit = () => {
    setUnit((prevUnit) => (prevUnit === 'metric' ? 'imperial' : 'metric'));
  };

  return (
    <WeatherContext.Provider value={{ theme, toggleTheme, unit, toggleUnit }}>
      {children}
    </WeatherContext.Provider>
  );
}

// 3. Custom hook for easy importing
export const useWeatherSettings = () => useContext(WeatherContext);