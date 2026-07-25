import { useState } from "react";

function Weather({ darkMode }) {
  const [city, setCity] = useState("");
const [weather, setWeather] = useState(null);
const [cityName, setCityName] = useState("");
const [error, setError] = useState("");
  const getWeather = () => {
    setError("");
  fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
  )
    .then((response) => response.json())
    .then((data) => {
  if (!data.results) {
  setError("City not found. Try another name.");
  setWeather(null);
  return;
}
const latitude = data.results[0].latitude;
  const longitude = data.results[0].longitude;
setCityName(data.results[0].name);
  return fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
  );
})
   .then((response) => {
  if (!response) return null;
  return response.json();
})
.then((data) => {
  if (data) {

    setWeather(data.current_weather);
  }
})
.catch((error) => {
  setError("Something went wrong. Check your internet connection.");
  setWeather(null);
});


}; 
const getCurrentLocation = () => {
  console.log("My Location clicked");

  if (!navigator.geolocation) {
    setError("Geolocation is not supported by your browser.");
    return;
  }

    navigator.geolocation.getCurrentPosition(
      (position) => {
  const latitude = position.coords.latitude;
  const longitude = position.coords.longitude;

  fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
  )
    .then((response) => response.json())
    .then((data) => {
  setWeather(data.current_weather);
  setError("");
  setCity("");           // Clear the search box
  setCityName("My Location"); // Or "Current Location"
});
},
      () => {
        setError("Location permission denied.");
      }
    );
  };

let background = "bg-blue-100";

if (weather) {
  if (weather.temperature >= 30) {
    background = "bg-orange-200";      // Hot
  } else if (weather.temperature >= 20) {
    background = "bg-yellow-100";      // Warm
  } else if (weather.temperature >= 10) {
    background = "bg-blue-200";        // Cool
  } else {
    background = "bg-cyan-200";        // Cold
  }

}
let weatherIcon = "🌤️";
if (weather) {
  if (weather.weathercode === 0) {
    weatherIcon = "☀️";
  } else if (weather.weathercode >= 1 && weather.weathercode <= 3) {
    weatherIcon = "☁️";
  } else if (weather.weathercode >= 45 && weather.weathercode <= 48) {
    weatherIcon = "🌫️";
  } else if (weather.weathercode >= 51 && weather.weathercode <= 67) {
    weatherIcon = "🌧️";
  } else if (weather.weathercode >= 71 && weather.weathercode <= 77) {
    weatherIcon = "❄️";
  } else if (weather.weathercode >= 95) {
    weatherIcon = "⛈️";
  }
}
  return (
  <div
    className={`${background} min-h-screen flex justify-center items-center transition-colors duration-700`}
  > 
    <div
  className={`rounded-3xl shadow-2xl p-8 w-full max-w-2xl ${
    darkMode ? "bg-gray-800 text-white" : "bg-white text-black"
  }`}
>
      <h1 className="text-3xl font-bold mb-6">
        Weather Station
      </h1>
<div className="flex items-center gap-3 mb-4">
  <input
    type="text"
    placeholder="Enter city name..."
    value={city}
    onChange={(e) => setCity(e.target.value)}
    onKeyDown={(e) => {
      if (e.key === "Enter") {
        getWeather();
      }
    }}
    className="flex-1 border-2 border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
  />

  <button
    onClick={getWeather}
    className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition duration-300"
  >
    Search
  </button>
  <button
  
  onClick={getCurrentLocation}
  className="bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700 transition duration-300"
>
  📍 My Location
</button>
</div>

      {error && (
        <p className="mt-4 text-red-500 font-semibold">
          {error}
        </p>
      )}



      {weather && (
        
        <div
  className={`mt-6 p-6 rounded-lg shadow ${
    darkMode
      ? "bg-gray-700 text-white"
      : "bg-white text-gray-900"
  }`}
>
        
          <div className="text-center">
           <h2 className={`text-2xl font-bold mb-2 ${darkMode ? "text-white" : "text-gray-900"}`}>
  {cityName}
</h2>
  <div className="text-6xl mb-2">
    {weatherIcon}
  </div>
  <h2 className={`text-5xl font-bold ${darkMode ? "text-white" : "text-gray-900"}`}>
  {weather.temperature}°C
</h2>
  <p className={`text-xl mt-2 ${darkMode ? "text-gray-200" : "text-gray-700"}`}>
    Wind Speed: {weather.windspeed} km/h
  </p>
</div>        </div>
      )}

    </div>
  </div>
);
}
export default Weather;