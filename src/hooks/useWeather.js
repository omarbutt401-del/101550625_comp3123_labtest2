import { useState, useEffect } from 'react';
import { fetchWeather$ } from '../services/weatherService';

export default function useWeather(city) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!city) return;
    setLoading(true);
    setError('');

    const sub = fetchWeather$(city).subscribe({
      next: (data) => {
        setWeather(data);
        setLoading(false);
      },
      error: (err) => {
        setError(
          err.response?.status === 404
            ? 'City not found Try another name.'
            : 'Failed to fetch weather. Check your API key network.'
        );
        setWeather(null);
        setLoading(false);
      },
    });

    return () => sub.unsubscribe();
  }, [city]);

  return { weather, loading, error };
}