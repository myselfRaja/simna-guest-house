import React from "react";
import "./Footer.css"
const Footer = () => {
  const landmarks = [
    { name: "New Market", distance: "0.2 km", icon: "🛍️" },
    { name: "Esplanade Metro", distance: "1.5 km", icon: "🚇" },
    { name: "Park Street", distance: "2 km", icon: "🍽️" },
    { name: "Victoria Memorial", distance: "3 km", icon: "🏛️" },
    { name: "Howrah Station", distance: "4 km", icon: "🚉" },
    { name: "Airport", distance: "18 km", icon: "✈️" }
  ];

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-title">Simna Guest House</h3>
            <p className="footer-description">
              Your comfortable stay in the heart of Kolkata. Experience the perfect blend of comfort and convenience.
            </p>
            <div className="footer-contact">
              <p>📍 New Market, Kolkata</p>
              <p>📞 +91 9007984789</p>
            </div>
          </div>

          <div className="footer-section">
            <h4 className="footer-subtitle">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#about">About Us</a></li>
              <li><a href="#rooms">Rooms & Rates</a></li>
              <li><a href="#facilities">Facilities</a></li>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-subtitle">Nearby Landmarks</h4>
            <ul className="footer-links">
              {landmarks.map((landmark, index) => (
                <li key={index}>
                  <span className="landmark-icon">{landmark.icon}</span>
                  {landmark.name} - {landmark.distance}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-copyright">
            <p>&copy; 2024 Simna Guest House. All rights reserved.</p>
          </div>
          <div className="footer-design">
            <p>
              Designed by{" "}
              <a 
                href="https://razasahebstudio.vercel.app/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="designer-link"
              >
                Ahmad Raja
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;