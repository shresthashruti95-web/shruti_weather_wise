
function WeatherCard({ icon, title, value, description }) {
  return (
    <div className="weather-card">
      <div className="weather-card-icon">
        {icon}
      </div>

      <h3>{title}</h3>

      <h2>{value}</h2>

      <p>{description}</p>
    </div>
  );
}

export default WeatherCard;
