# Weather-App

A clean, modern weather dashboard that retrieves live weather data for any city using the OpenWeather API. The app displays current temperature, humidity, wind speed, feels-like temperature, pressure, sunrise/sunset times, and an animated weather background.

## Features

- Real-time weather lookup by city name
- Clean glassmorphism UI with modern typography
- Dynamic background colors for weather conditions
- Weather icon support using OpenWeather icons
- Additional details: feels like, humidity, pressure, sunrise, sunset
- Responsive layout for mobile and desktop

## Preview

Start a local server in the project directory and open:

```
http://localhost:5500
```

## Run locally

1. Open the `Weather-App` folder in your terminal
2. Start a local server:

```bash
python -m http.server 5500
```

3. Open the preview URL in your browser

## Notes

- This project uses the OpenWeather API key stored in `script.js`.
- If the API key expires or if you want your own key, replace the value of `apiKey` in `script.js`.

## Files

- `index.html` — Main page structure
- `style.css` — App styling and responsive layout
- `script.js` — Weather API logic and UI updates

## License

This project is open and free to use for learning and personal use.
