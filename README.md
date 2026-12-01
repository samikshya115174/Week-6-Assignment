# SkyCast: Multi-Page Weather App

A responsive React app with three routes (Home, About, Contact), live weather from a
third-party REST API, and user settings saved in the browser's Local Storage.

## API choice

SkyCast uses the **[Open-Meteo](https://open-meteo.com/) Forecast API**
(`https://api.open-meteo.com/v1/forecast`). I chose it because:

- It is free for non-commercial use and **needs no API key**, so the project runs right after install.
- It supports cross-origin requests from the browser, so no backend is needed.
- It returns the three required metrics in one call: temperature (`temperature_2m`),
  humidity (`relative_humidity_2m`) and a weather code (`weather_code`) that the app turns into text such as "Light rain".

If you would rather use OpenWeatherMap, only `src/services/weatherApi.js` needs to change.
The rest of the app talks to that one function.

## Environment variables and API keys

None. Open-Meteo works without a key, so there is no `.env` file to create.

## Local setup

Requires [Node.js](https://nodejs.org/) 18 or newer.

```bash
npm install      # install dependencies
npm run dev      # start the dev server, then open the URL it prints (usually http://localhost:5173)
npm run build    # create a production build in dist/
npm run preview  # serve the production build locally
```

## Features

| Requirement | Where it lives |
| --- | --- |
| Routes `/`, `/about`, `/contact` on one scrolling page | `src/App.jsx`, `src/pages/OnePage.jsx` |
| Shared navbar, no page reloads | `src/components/Navbar.jsx` (`NavLink`) |
| Fetch on mount, refetch on city change | `src/hooks/useWeather.js` (`useEffect`) |
| Controlled city `<select>` (7 cities) | `src/components/CitySelect.jsx`, `src/data/cities.js` |
| Celsius / Fahrenheit toggle and Dark / Light theme saved in Local Storage | `src/context/SettingsContext.jsx`, `src/hooks/useLocalStorage.js` |
| Accessible contact form (paired labels) | `src/pages/Contact.jsx` |

## Project structure

```
src/
  main.jsx                 entry point (Router + settings provider)
  App.jsx                  navbar and route table
  components/              Navbar, CitySelect, UnitToggle, WeatherCard
  pages/                   OnePage (Home + About + Contact sections), NotFound
  hooks/                   useWeather (data fetching), useLocalStorage
  context/                 SettingsContext (unit, theme, last city)
  services/weatherApi.js   the only file that calls the API
  data/cities.js           city list and coordinates
  utils/                   temperature conversion, weather code text
  styles/index.css         theme variables and layout
```

## How infinite render loops are avoided

- The fetch effect in `useWeather` depends only on `city` (a stable object from a constant list) and a retry counter.
- Changing the unit does **not** refetch. The API returns Celsius and the conversion to Fahrenheit happens at render time.
- An `AbortController` cancels an in-flight request when the city changes or the component unmounts, so a slow
  earlier response can never overwrite a newer one.

## Saved settings

Stored under these Local Storage keys: `skycast-unit` (`C` or `F`), `skycast-theme` (`light` or `dark`)
and `skycast-city` (the last selected city). A small script in `index.html` applies the saved theme before
React loads, so there is no flash of the wrong theme on refresh.

## Notes

- The contact form validates input and shows a confirmation, but there is no server, so nothing is actually sent.
- `vite.config.js` no longer contains the `devtools` option from the original file, which is not a valid Vite 6 setting.
