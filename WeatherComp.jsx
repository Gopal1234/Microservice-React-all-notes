import { useState, useEffect } from "react";

const WeatherApp = () => {
  const [temp, setTemp] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=13.0827&longitude=80.2707&current=temperature_2m,weathercode,windspeed_10m&timezone=auto"
    )
      .then((res) => res.json())
      .then((data) => {
        setTemp(data.current.temperature_2m); 
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching weather:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading weather data...</p>;

  return (
    <div>
      <h2>Weather in Chennai</h2>
      <p>Temperature: {temp} °C</p>

      {temp < 20 && <p>❄️ It's cold, wear a jacket!</p>}
      {temp >= 20 && temp < 30 && <p>🌤️ Pleasant weather, enjoy your day!</p>}
      {temp >= 30 && <p>🔥 It's hot, stay hydrated!</p>}
    </div>
  );
};

export default WeatherApp;
