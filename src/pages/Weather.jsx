import { useState, useEffect } from "react";
import Footer from "../components/Footer";

function Weather({ darkMode }) {
  const [city, setCity] = useState("");
  const [cityName, setCityName] = useState("");
  const [weather, setWeather] = useState(null);
  const [hourly, setHourly] = useState(null);
  const [daily, setDaily] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getWeatherIcon = (code) => {
    if (code === 0) return "☀️";
    if (code >= 1 && code <= 3) return "⛅";
    if (code >= 45 && code <= 48) return "🌫️";
    if (code >= 51 && code <= 67) return "🌧️";
    if (code >= 71 && code <= 77) return "❄️";
    if (code >= 80 && code <= 82) return "🌦️";
    if (code >= 95) return "⛈️";
    return "🌤️";
  };

  const loadWeather = (cityToSearch) => {
    if (!cityToSearch) return;

    setLoading(true);
    setError("");

    fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${cityToSearch}&count=1`
    )
      .then((response) => response.json())
      .then((geoData) => {
        if (!geoData.results) {
          throw new Error("City not found.");
        }

        const latitude = geoData.results[0].latitude;
        const longitude = geoData.results[0].longitude;

        setCityName(geoData.results[0].name);

        return fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&hourly=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=7&timezone=auto`
        );
      })
      .then((response) => response.json())
      .then((data) => {
        console.log("WEATHER DATA:", data);
        setWeather(data.current_weather);
        setHourly(data.hourly);
        setDaily(data.daily);
      })
      .catch((err) => {
        setError(err.message);
        setWeather(null);
        setHourly(null);
        setDaily(null);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const getWeather = () => {
    setLoading(true);
setError("");
    loadWeather(city);
  };

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        setLoading(true);
        setError("");

        fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&hourly=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=7&timezone=auto`
        )
          .then((response) => response.json())
          .then((data) => {
            setCityName("My Location");
            setWeather(data.current_weather);
            setHourly(data.hourly);
            setDaily(data.daily);
            setCity("");
          })
          .catch(() => {
            setError("Unable to get weather.");
          })
          .finally(() => {
            setLoading(false);
          });
      },
      () => {
        setError("Location permission denied.");
      }
    );
  };

  useEffect(() => {
    loadWeather("Addis Ababa");
  }, []);

  let background = "bg-sky-100";

if (weather) {
  const code = weather.weathercode;

  // Thunderstorm
  if (code >= 95 && code <= 99) {
    background = "bg-slate-400";
  }

  // Rain
  else if (
    (code >= 51 && code <= 67) ||
    (code >= 80 && code <= 82)
  ) {
    background = "bg-blue-300";
  }

  // Snow
  else if (code >= 71 && code <= 77) {
    background = "bg-cyan-100";
  }

  // Fog
  else if (code >= 45 && code <= 48) {
    background = "bg-gray-300";
  }

  // Clear / cloudy
  else if (code >= 0 && code <= 3) {
    if (weather.temperature >= 30) {
      background = "bg-orange-200";
    } else if (weather.temperature >= 20) {
      background = "bg-yellow-100";
    } else {
      background = "bg-sky-200";
    }
  }
}

  const weatherIcon = weather
    ? getWeatherIcon(weather.weathercode)
    : "🌤️";
     return (
  <div
    className={`${background} min-h-screen flex flex-col transition-all duration-700 ease-in-out`}
  >
      <div className="max-w-5xl mx-auto px-6 py-10">

        {/* Header */}

        <div className="text-center mb-10">

          <h1 className="text-3xl md:text-4xl font-semibold">
  Weather Forecast
</h1>
          <p
            className={`mt-2 text-base ${
              darkMode
                ? "text-gray-300"
                : "text-gray-600"
            }`}
          >
            Real-time weather updates anywhere in the world.
          </p>

        </div>

        {/* Search */}

        <div
          className={`rounded-3xl p-5
backdrop-blur-xl
border
shadow-lg
${
  darkMode
    ? "bg-slate-800/45 border-white/10"
    : "bg-white/55 border-white/70"
}`}
        >

          <div className="flex flex-col md:flex-row gap-4">

            <input
              type="text"
              placeholder="Search city..."
              value={city}
              onChange={(e) => setCity(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  getWeather();
                }
              }}
              className="flex-1 border rounded-xl px-5 py-3 text-black"
            />

            <button
              onClick={getWeather}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 rounded-xl transition"
            >
              Search
            </button>

            <button
              onClick={getCurrentLocation}
              className="bg-green-600 hover:bg-green-700 text-white px-6 rounded-xl transition"
            >
              📍 My Location
            </button>

          </div>

        </div>

        {/* Loading */}

        {loading && (

          <div className="text-center mt-10">

            <p className="text-xl font-semibold">
              Loading weather...
            </p>

          </div>

        )}

      
        {/* Error */}

        {error && (

          <div className="text-center mt-8">

            <p className="text-red-500 font-semibold">
              {error}
            </p>

          </div>

        )}

        {/* Current Weather */}

        {weather && (

          <div
            className={`mt-10 rounded-[32px] p-10
backdrop-blur-xl
border
shadow-xl
${
  darkMode
    ? "bg-slate-800/50 border-white/10"
    : "bg-white/55 border-white/70"
}`}
          >

            <div className="flex flex-col md:flex-row justify-between items-center">

              <div>

                <p
                  className={`uppercase tracking-widest ${
                    darkMode
                      ? "text-gray-400"
                      : "text-gray-500"
                  }`}
                >
                  Current Weather
                </p>
<h2 className="text-5xl font-bold mt-2">
  {cityName}
</h2>

                <h1 className="text-6xl font-semibold mt-5">
  {Math.round(weather.temperature)}°
</h1>

                <p className="text-base mt-3">
                  Wind Speed • {weather.windspeed} km/h
                </p>

              </div>

              <div className="text-[80px] mt-6 md:mt-0">
                {weatherIcon}
              </div>

            </div>

          </div>

        )}

        {/* Hourly Forecast */}

        {hourly && (

          <div className="mt-12">

            <h2 className="text-2xl font-semibold mb-5">
              Hourly Forecast
            </h2>

            <div className="flex gap-5 overflow-x-auto pb-3">

              {hourly.time.slice(0, 12).map((time, index) => (

                <div
                  key={time}
                  className={`min-w-[120px] rounded-3xl p-5 text-center
backdrop-blur-lg
border
shadow-lg
transition-all duration-300
hover:-translate-y-2 ${
  darkMode
    ? "bg-slate-800/45 border-white/10"
    : "bg-white/55 border-white/70"
}`}
                >

                  <p
                    className={`text-sm ${
                      darkMode
                        ? "text-gray-400"
                        : "text-gray-500"
                    }`}
                  >
                    {time.split("T")[1]}
                  </p>

                  <div className="text-5xl my-4">
                    {getWeatherIcon(hourly.weather_code[index])}
                  </div>

                  <h3 className="text-xl font-semibold">
                    {Math.round(hourly.temperature_2m[index])}°
                  </h3>

                </div>

              ))}

            </div>

          </div>

        )}

        {/* Daily Forecast */}

        {daily && (

          <div className="mt-12">

            <h2 className="text-3xl font-bold mb-6">
              7-Day Forecast
            </h2>

            <div className="space-y-4">

              {daily.time.map((day, index) => (

                <div
                  key={day}
                  className={`flex items-center justify-between
rounded-3xl px-6 py-5
backdrop-blur-lg
border
shadow-lg
transition-all duration-300
hover:scale-[1.01]
${
  darkMode
    ? "bg-slate-800/45 border-white/10"
    : "bg-white/55 border-white/70"
}`}
                >

                  <div>

                    <h3 className="font-bold text-lg">
                      {new Date(day).toLocaleDateString(
                        "en-US",
                        {
                          weekday: "long",
                        }
                      )}
                    </h3>

                    <p
                      className={`text-sm ${
                        darkMode
                          ? "text-gray-400"
                          : "text-gray-500"
                      }`}
                    >
                      {day}
                    </p>

                  </div>

                  <div className="text-4xl">
                    {getWeatherIcon(
                      daily.weather_code[index]
                    )}
                  </div>

                  <div className="text-right">

                    <h3 className="font-semibold text-base">
                      {Math.round(
                        daily.temperature_2m_max[index]
                      )}
                      
                    </h3>

                    <p
                      className={`${
                        darkMode
                          ? "text-gray-400"
                          : "text-gray-500"
                      }`}
                    >
                      {Math.round(
                        daily.temperature_2m_min[index]
                      )}
                      °
                    </p>

                  </div>

                </div>

              ))}

            </div>

          </div>

        )}
              </div>
            

      <Footer darkMode={darkMode} />

    </div>
  );
}

export default Weather;