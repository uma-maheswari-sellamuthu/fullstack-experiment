import { useState, useEffect } from 'react';
import { useWeatherSettings } from '../WeatherContext';
import '../App.css'; 

export default function WeatherDashboard() {
  const { theme, toggleTheme, unit, toggleUnit } = useWeatherSettings();

  const [time, setTime] = useState(new Date());
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // NEW STATES FOR SEARCHING
  const [searchInput, setSearchInput] = useState('');
  const [searchQuery, setSearchQuery] = useState({ type: 'auto', value: '' });

  // 1. LIVE CLOCK
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // 2. FETCH WEATHER (Triggers on load, on search, or on unit toggle)
  useEffect(() => {
    const fetchWeather = async (url) => {
      setLoading(true);
      try {
        const response = await fetch(url);
        const data = await response.json();
        
        // Check if the API successfully found the city (Code 200)
        if (data.cod === 200 || data.cod === "200") {
          setWeatherData(data);
        } else {
          alert("City not found! Please check your spelling.");
        }
      } catch (error) {
        console.error("Error fetching weather:", error);
      } finally {
        setLoading(false);
      }
    };

    const API_KEY = '3660428e1dd3f65a3040941465bcd166';

    if (searchQuery.type === 'city') {
      // User searched for a specific city
      fetchWeather(`https://api.openweathermap.org/data/2.5/weather?q=${searchQuery.value}&units=${unit}&appid=${API_KEY}`);
    } else {
      // Default: Use Geolocation
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const { latitude, longitude } = position.coords;
            fetchWeather(`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=${unit}&appid=${API_KEY}`);
          },
          () => {
            console.warn("Location denied. Using fallback.");
            fetchWeather(`https://api.openweathermap.org/data/2.5/weather?q=Ponneri&units=${unit}&appid=${API_KEY}`);
          }
        );
      } else {
        fetchWeather(`https://api.openweathermap.org/data/2.5/weather?q=Ponneri&units=${unit}&appid=${API_KEY}`);
      }
    }
  }, [searchQuery, unit]); // This useEffect runs anytime a search happens OR units change!

  // 3. SEARCH SUBMIT HANDLER
  const handleSearch = (e) => {
    e.preventDefault(); // Prevents the page from refreshing when you press Enter
    if (searchInput.trim() !== "") {
      setSearchQuery({ type: 'city', value: searchInput });
      setSearchInput(''); // Clear the input box after searching
    }
  };

  const dynamicThemeStyle = {
    backgroundColor: theme === 'light' ? '#ffffff' : '#1e1e1e',
    color: theme === 'light' ? '#333333' : '#ffffff',
    boxShadow: theme === 'light' ? '0 10px 40px rgba(0,0,0,0.1)' : '0 10px 40px rgba(0,0,0,0.6)',
  };

  return (
    <div className="dashboard-container" style={dynamicThemeStyle}>
      <h2>Live Dashboard</h2>
      
      <h1 className="time-text">
        {time.toLocaleTimeString()}
      </h1>

      {/* NEW SEARCH BAR */}
      <form onSubmit={handleSearch} className="search-form">
        <input 
          type="text" 
          placeholder="Search any city..." 
          className="search-input"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
        <button type="submit" className="btn btn-search">Search</button>
      </form>

      <hr style={{ borderColor: theme === 'light' ? '#eee' : '#333' }} />

      {loading ? (
        <p style={{ marginTop: '20px' }}>Fetching weather data...</p>
      ) : weatherData && weatherData.main ? (
        <div>
          <h3 className="city-text">{weatherData.name}, {weatherData.sys.country}</h3>
          <p className="temp-text">
            {Math.round(weatherData.main.temp)}°{unit === 'metric' ? 'C' : 'F'}
          </p>
          <p className="desc-text">
            {weatherData.weather[0].description}
          </p>
        </div>
      ) : null}

      <div className="button-group">
        <button onClick={toggleTheme} className="btn btn-theme">
          Toggle Theme
        </button>
        <button onClick={toggleUnit} className="btn btn-unit">
          Switch to °{unit === 'metric' ? 'F' : 'C'}
        </button>
      </div>
    </div>
  );
}