export default function WeatherCard({ data }) {
  const { name, sys, main, weather } = data;
  const condition = weather[0];
  const iconUrl = `https://openweathermap.org/img/wn/${condition.icon}@2x.png`;

  const now = new Date();
  const dateStr = now.toLocaleDateString(undefined, {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
  });

  return (
    <div className="weather-card">
      <div className="card-left">
        <h2>{now.toLocaleDateString(undefined, { weekday: 'long' })}</h2>
        <p>{dateStr}</p>
        <p>
          {name} — {sys.country}
        </p>
        <img src={iconUrl} alt={condition.description} className="weather-icon" />
        <h1>{Math.round(main.temp)}°C</h1>
        <p className="condition">{condition.description}</p>
      </div>
    </div>
  );
}