# 101550625_comp3123_labtest2 — Weather App

## Project Description
React weather app that displays current weather for any city using the
OpenWeatherMap API. Users can search by city; the UI shows temperature,
condition, icon, humidity, wind, pressure, and visibility.

## API Used
- **OpenWeatherMap Current Weather API**
- Endpoint: `https://api.openweathermap.org/data/2.5/weather`
- Auth: free API key (`appid` param)

## Setup
1. `npm install`
2. Create `.env` in project root:
3. `npm start`
4. Open http://localhost:3000

## Tech Stack
- React
- Axios (HTTP)
- RxJS
- CSS

## Features
- Search by city (dynamic update)
- Real time current weather
- Weather icon, condition, temperature, details
- Loading and error states
- Responsive layout

## Screenshots
![Home](screenshots/home.png)
![Search](screenshots/search.png)
![Error](screenshots/error.png)

## Live Demo
Deployed on Vercel: https://101550625-comp3123-labtest2.vercel.app

## Notes
- Units set to metric (°C).
- API key stored in `.env` (not committed).