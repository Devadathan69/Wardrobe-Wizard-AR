import React, { useState } from "react";
import WeatherPanel from "./components/WeatherPanel";
import ARScene from "./components/ARScene";
import "./index.css";

function App() {
  const [weather, setWeather] = useState(null);

  return (
    <div>
      <h1>Wardrobe Wizard AR 🧥🕶️</h1>
      <WeatherPanel onWeatherFetched={setWeather} />
      {weather && <ARScene weatherCondition={weather} />}
    </div>
  );
}

export default App;
