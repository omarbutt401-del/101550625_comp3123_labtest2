import { useState } from 'react';
import './App.css';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import WeatherDetails from './components/WeatherDetails';
import useWeather from './hooks/useWeather';

export default function App() {
  const [city, setCity] = useState('Toronto');
  const { weather, loading, error } = useWeather(city);

  return (
    <div className="app">
      <header>
        <h1>Weather <strong>Forecast</strong></h1>
        <SearchBar onSearch={setCity} />
      </header>

      {loading && <p className="status">Loading…</p>}
      {error && <p className="status error">{error}</p>}

      {weather && (
        <main className="dashboard">
          <WeatherCard data={weather} />
          <WeatherDetails data={weather} />
        </main>
      )}
    </div>
  );
}