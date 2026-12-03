export default function WeatherDetails({ data }) {
  const { main, wind, visibility } = data;
  return (
    <div className="weather-details">
      <h3>weather details</h3>
      <ul>
        <li><span>Feels Like</span><span>{Math.round(main.feels_like)}°C</span></li>
        <li><span>Min / Max</span><span>{Math.round(main.temp_min)}° / {Math.round(main.temp_max)}°</span></li>
        <li><span>Humidity</span><span>{main.humidity}%</span></li>
        <li><span>Pressure</span><span>{main.pressure} mb</span></li>
        <li><span>Wind</span><span>{wind.speed} km/h @ {wind.deg}°</span></li>
        <li><span>Visibility</span><span>{(visibility / 1000).toFixed(1)} km</span></li>
      </ul>
    </div>
  );
}