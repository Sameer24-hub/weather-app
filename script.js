const apiKey = "e33354f16254687a15b0f926b90ba40d";
const weatherInfo = document.getElementById("weather-info");
const warningMessage = document.getElementById("warning-message");

function formatTime(timestamp, timezone) {
  const date = new Date((timestamp + timezone) * 1000);
  return date.toUTCString().match(/\d{2}:\d{2}/)[0];
}

function setBackground(condition) {
  const body = document.body;
  body.className = "";
  const normalized = condition.toLowerCase();

  if (normalized.includes("cloud")) {
    body.classList.add("clouds");
  } else if (normalized.includes("rain") || normalized.includes("drizzle")) {
    body.classList.add("rain");
  } else if (normalized.includes("snow")) {
    body.classList.add("snow");
  } else if (normalized.includes("thunder")) {
    body.classList.add("thunderstorm");
  } else if (normalized.includes("mist") || normalized.includes("haze") || normalized.includes("fog")) {
    body.classList.add("mist");
  } else {
    body.classList.add("clear");
  }
}

async function getWeather() {
  const city = document.getElementById("city").value.trim();
  warningMessage.textContent = "";

  if (!city) {
    warningMessage.textContent = "⚠️ Please enter a city name.";
    weatherInfo.classList.add("hidden");
    return;
  }

  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`;

  try {
    const response = await fetch(apiUrl);
    const data = await response.json();

    if (response.ok) {
      document.getElementById("location").textContent = `${data.name}, ${data.sys.country}`;
      document.getElementById("temperature").textContent = `${Math.round(data.main.temp)}°C · Feels like ${Math.round(data.main.feels_like)}°C`;
      document.getElementById("weather-icon").src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;
      document.getElementById("weather-icon").alt = data.weather[0].description;
      document.getElementById("weather-description").textContent = `${data.weather[0].description.charAt(0).toUpperCase() + data.weather[0].description.slice(1)}`;
      document.getElementById("humidity").textContent = `${data.main.humidity}%`;
      document.getElementById("wind-speed").textContent = `${Math.round(data.wind.speed)} m/s`;
      document.getElementById("feels-like").textContent = `${Math.round(data.main.feels_like)}°C`;
      document.getElementById("pressure").textContent = `${data.main.pressure} hPa`;
      document.getElementById("sunrise").textContent = `${formatTime(data.sys.sunrise, data.timezone)} UTC`;
      document.getElementById("sunset").textContent = `${formatTime(data.sys.sunset, data.timezone)} UTC`;

      setBackground(data.weather[0].main);
      weatherInfo.classList.remove("hidden");
    } else {
      warningMessage.textContent = `❌ ${data.message}`;
      weatherInfo.classList.add("hidden");
    }
  } catch (error) {
    console.error("Error fetching weather data:", error);
    warningMessage.textContent = "⚠️ Error fetching weather data. Please try again later.";
    weatherInfo.classList.add("hidden");
  }
}

document.getElementById("city").addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    getWeather();
  }
});

