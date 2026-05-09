import { WeatherProvider } from './WeatherContext';
import WeatherDashboard from './components/WeatherDashboard';

function App() {
  return (
    <WeatherProvider>
      <div style={{ minHeight: '100vh', padding: '20px' }}>
        <WeatherDashboard />
      </div>
    </WeatherProvider>
  );
}

export default App;