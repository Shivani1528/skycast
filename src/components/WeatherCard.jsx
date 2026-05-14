function WeatherCard({ weather }) {
  return (
    <div className='weather-card'>
      <h2>
        {weather.city}, {weather.country}
      </h2>

      <h1>{weather.temperature}°C</h1>

      <p>{weather.condition}</p>

      <div className='weather-details'>
        <p>Humidity: {weather.humidity}%</p>
        <p>Wind: {weather.wind} km/h</p>
      </div>
    </div>
  )
}

export default WeatherCard