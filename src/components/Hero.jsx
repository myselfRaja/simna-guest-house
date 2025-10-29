import React from "react";
import "./Hero.css";

const Hero = () => {
  const whatsapp = "919007984789";
  const phone = "9007984789";

  return (
    <section id="hero" className="hero-section">
      <div className="hero-background">
        <div 
          className="hero-image"
          style={{ backgroundImage: "url('/hero.png')" }}
        ></div>
        <div className="hero-overlay"></div>
      </div>
      
      <div className="hero-content">
        <div className="hero-badge">
          <span>⭐ 4.8 Rating</span>
        </div>
        
        <h1 className="hero-title">
          Simna Guest House
          <span className="hero-subtitle">Kolkata</span>
        </h1>
        
        

        <div className="hero-features">
          <div className="feature-item">
            <span className="feature-icon">🛌</span>
            <span>Comfortable Rooms</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">📍</span>
            <span>Prime Location</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">💰</span>
            <span>Budget Friendly</span>
          </div>
        </div>

        <div className="hero-buttons">
          <a
            href={`https://wa.me/${whatsapp}?text=Hi, I want to enquire about room availability at Simna Guest House`}
            className="btn btn-whatsapp"
            target="_blank"
            rel="noreferrer"
          >
            <span className="btn-icon">💬</span>
            WhatsApp Inquiry
          </a>
          <a href={`tel:+91${phone}`} className="btn btn-call">
            <span className="btn-icon">📞</span>
            Call Now
          </a>
        </div>

        <div className="hero-location">
          <span className="location-pin">📍</span>
          New Market, Kolkata • Open 24/7
        </div>
      </div>

      <div className="hero-scroll-indicator">
        <span>Scroll Down</span>
        <div className="scroll-arrow"></div>
      </div>
    </section>
  );
};

export default Hero;