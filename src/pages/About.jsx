
function About() {
  return (
    <section className="page-container">
      <div className="page-heading">
        <span className="eyebrow">ABOUT THE PROJECT</span>
        <h1>Weather information, made simple.</h1>
        <p>
          WeatherWise is a weather forecasting application designed
          to make checking weather conditions simple and convenient.
        </p>
      </div>

      <div className="about-card">
        <h2>What is WeatherWise?</h2>
        <p>
          WeatherWise allows users to explore weather information
          for different cities around the world. It retrieves weather
          data from the Open-Meteo API and presents it through a
          simple and user-friendly interface.
        </p>

        <h2>Technologies Used</h2>
        <ul>
          <li>React.js</li>
          <li>JavaScript</li>
          <li>React Router</li>
          <li>Open-Meteo Weather API</li>
          <li>CSS</li>
          <li>Local Storage</li>
        </ul>
      </div>
    </section>
  );
}

export default About;
