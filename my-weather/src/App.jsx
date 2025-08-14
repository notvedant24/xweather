import { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_KEY = "5bf5343c33a340cdac2182716251408"; // Replace with your WeatherAPI key

  const fetchWeather = async () => {
    if (!city.trim()) return;
    setWeatherData(null);
    setLoading(true);

    try {
      const res = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}`
      );

      if (!res.ok) {
        throw new Error("Invalid city");
      }

      const data = await res.json();
      setWeatherData({
        temp: data.current.temp_c,
        humidity: data.current.humidity,
        condition: data.current.condition.text,
        wind: data.current.wind_kph,
      });
    } catch (error) {
      alert("Failed to fetch weather data");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <div>
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={fetchWeather}>Search</button>
      </div>

      {loading && <p>Loading data...</p>}

      {weatherData && (
        <div className="weather-cards">
          <div className="weather-card">
            <strong>Temperature</strong>
            <p>{weatherData.temp}°C</p>
          </div>
          <div className="weather-card">
            <strong>Humidity</strong>
            <p>{weatherData.humidity}%</p>
          </div>
          <div className="weather-card">
            <strong>Condition</strong>
            <p>{weatherData.condition}</p>
          </div>
          <div className="weather-card">
            <strong>Wind Speed</strong>
            <p>{weatherData.wind} kph</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
