import axios from 'axios';
import { from } from 'rxjs';
import { map } from 'rxjs/operators';

const BASE = 'https://api.openweathermap.org/data/2.5/weather';
const KEY = process.env.REACT_APP_WEATHER_API_KEY;

export const fetchWeather$ = (city) =>
  from(
    axios.get(BASE, {
      params: { q: city, appid: KEY, units: 'metric' },
    })
  ).pipe(map((res) => res.data));