function WeatherCard({ data }) {
  return (
    <div className="card">
      <h2>{data.name}</h2>

      <img
        src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
        alt="weather icon"
      />

      <p>Temperature: {data.main.temp} °C</p>
      <p>Humidity: {data.main.humidity}%</p>
      <p>Condition: {data.weather[0].description.toUpperCase()}</p>
    </div>
  );
}

export default WeatherCard;