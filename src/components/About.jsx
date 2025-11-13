import React from "react";
import "./About.css"
const About = () => (
  <section id="about" className="about-section">
    <div className="about-container">
      <h2 className="about-title">About Simna Guest House</h2>
      <div className="about-content">
        <p className="about-text">
          Inaugurated in August 2023, Simna Guest House offers a peaceful and comfortable stay in the heart of Kolkata. Located near New Market, Esplanade, Victoria Memorial, and Park Street — perfect for travellers looking for convenience and comfort.
        </p>
        <p className="about-text">
          We provide WiFi, AC, TV, filtered RO water, 24hr electricity & water, western toilets, and geysers. The property is couple-friendly and maintained with utmost hygiene.
        </p>
      </div>
      <div className="about-highlights">
        <div className="highlight-item">
          <span className="highlight-icon">📍</span>
          <span>Prime Location</span>
        </div>
        <div className="highlight-item">
          <span className="highlight-icon">👫</span>
          <span>Couple Friendly</span>
        </div>
        <div className="highlight-item">
          <span className="highlight-icon">🧼</span>
          <span>Premium Hygiene</span>
        </div>
        
      </div>
    </div>
  </section>
);

export default About;