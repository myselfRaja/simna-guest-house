import React from "react";
import "./Hero.css";

const Hero = () => {
  const whatsapp = "919007984789";
  const phone = "9007984789";

  return (
    <section id="hero" className="hero-section">
      {/* === Background Layer === */}
      <div className="hero-background">
        <div
          className="hero-image"
          style={{ backgroundImage: "url('/hero.png')" }}
        ></div>
        <div className="hero-gradient-overlay"></div>
      </div>

      {/* === Main Content === */}
      <div className="hero-content">
        {/* Badge */}
        <div className="hero-badge">
          <span>⭐ Rated 4.8 by Guests</span>
        </div>

        {/* Title */}
        <h1 className="hero-title">
          Welcome to <span className="highlight">Simna Guest House</span>
          <span className="hero-subtitle">Your Comfort Stay in Kolkata</span>
        </h1>

        {/* Offer Line */}
        <p className="hero-offer">
          🎉 <b>Special:</b> Wedding Guest Stay – ₹1000/room (4 rooms, up to 15 guests)
        </p>

        {/* Features */}
        <div className="hero-features">
          <div className="feature-item">
            <span className="feature-icon">🛌</span>
            <span>Comfortable AC Rooms</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">📍</span>
            <span>Near New Market, Kolkata</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">💰</span>
            <span>Affordable Pricing</span>
          </div>
        </div>

        {/* Buttons */}
        <div className="hero-buttons">
          <a
            href={`https://wa.me/${whatsapp}?text=Hi, I want to book a room at Simna Guest House`}
            className="btn btn-whatsapp"
            target="_blank"
            rel="noreferrer"
          >
            💬 WhatsApp Us
          </a>
          <a href={`tel:+91${phone}`} className="btn btn-call">
            📞 Call Now
          </a>
        </div>

        {/* Location */}
        <div className="hero-location">
          📍 Near New Market, Kolkata • Open 24/7
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="hero-scroll-indicator">
        <span>Scroll Down</span>
        <div className="scroll-arrow"></div>
      </div>
    </section>
  );
};

export default Hero;
