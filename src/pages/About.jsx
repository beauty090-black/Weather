import React from 'react';
import './About.css';

const About = () => {
  return (
    <main className="about">
      {/* HERO */}
      <section className="about-hero">
        <div className="hero-content">
          <h1>About Weather Intelligence App</h1>
          <p>
            Stay ahead of the weather with real-time updates, accurate forecasts, and
            global coverage, all at your fingertips.
          </p>
        </div>
      </section>
      <section className="about-features">
        <h2>Features</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <h3>🌍 Global Coverage</h3>
            <p>Get weather information from cities all around the world.</p>
          </div>
          <div className="feature-card">
            <h3>⏱️ Real-Time Data</h3>
            <p>Instant updates directly from trusted weather sources.</p>
          </div>
          <div className="feature-card">
            <h3>📊 Accurate Forecasts</h3>
            <p>Reliable temperature, wind speed, and humidity data.</p>
          </div>
          <div className="feature-card">
            <h3>📱 Mobile Friendly</h3>
            <p>Optimized experience for desktops, tablets, and mobile devices.</p>
          </div>
        </div>
      </section>
      <section className="about-tech">
        <h2>Tech Stack</h2>
        <p>
          Built with <strong>React</strong>, <strong>JavaScript</strong>, and styled with custom
          CSS. Fetches real-time weather data from the <strong>OpenWeatherMap API</strong>.
        </p>
      </section>
      <section className="about-cta">
        <h2>Start Exploring</h2>
        <p>Search for your city now and see the weather in real-time!</p>
      </section>
    </main>
  );
};

export default About;
