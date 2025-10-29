import React, { useState } from "react";
import './Header.css'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="custom-navbar">
      <div className="nav-container">
        <a className="nav-brand" href="#hero" onClick={closeMenu}>
      
          <span className="brand-text">Simna Guest House</span>
        </a>
        
        <button className="nav-toggle" onClick={toggleMenu}>
          <span className="toggle-icon">{isMenuOpen ? "✕" : "☰"}</span>
        </button>
        
        <div className={`nav-menu ${isMenuOpen ? "active" : ""}`}>
          <ul className="nav-list">
            <li className="nav-item">
              <a className="nav-link" href="#about" onClick={closeMenu}>About</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#rooms" onClick={closeMenu}>Rooms</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#facilities" onClick={closeMenu}>Facilities</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#gallery" onClick={closeMenu}>Gallery</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#contact" onClick={closeMenu}>Contact</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Header;