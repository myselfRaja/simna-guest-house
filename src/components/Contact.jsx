import React, { useState } from "react";
import './Contact.css'
const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const whatsappMessage = `Name: ${formData.name}%0AEmail: ${formData.email}%0APhone: ${formData.phone}%0AMessage: ${formData.message}`;
    window.open(`https://wa.me/91XXXXXXXXXX?text=${whatsappMessage}`, '_blank');
  };

  const address = "ground floor, 5, Dedar Baksh lane, Janbazar, Taltala, Kolkata, West Bengal 700016";
  const googleMapsUrl = `https://maps.google.com/maps?q=${encodeURIComponent(address)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <div className="contact-header">
          <h2 className="contact-title">Contact Us</h2>
          <p className="contact-subtitle">Get in touch for bookings and inquiries</p>
        </div>

        <div className="contact-content">
          {/* Contact Form Card */}
          <div className="contact-card">
            <h3>Send us a Message</h3>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your full name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="Enter your phone number"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                  placeholder="Tell us about your requirements..."
                ></textarea>
              </div>

              <button type="submit" className="submit-btn">
                <span className="btn-icon">💬</span>
                Send via WhatsApp
              </button>
            </form>
          </div>

          {/* Visit Us Card with Map */}
          <div className="contact-card">
            <h3>Visit Us</h3>
            
            <div className="info-item">
              <div className="info-icon">📍</div>
              <div className="info-content">
                <h4>Address</h4>
                <p>{address}</p>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">📞</div>
              <div className="info-content">
                <h4>Phone</h4>
                <p>+91 9007984789</p>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">🕒</div>
              <div className="info-content">
                <h4>Opening Hours</h4>
                <p>24/7 - Check-in anytime</p>
              </div>
            </div>

            {/* Map inside the same card */}
            <div className="map-container">
              <iframe
                src={googleMapsUrl}
                width="100%"
                height="200"
                style={{ border: 0, borderRadius: "10px" }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Simna Guest House Location"
              ></iframe>
            </div>

            <div className="quick-actions">
              <a 
                href="https://wa.me/91XXXXXXXXXX?text=Hi, I want to book a room at Simna Guest House" 
                className="action-btn whatsapp-btn"
                target="_blank"
                rel="noreferrer"
              >
                <span className="btn-icon">💬</span>
                Quick WhatsApp
              </a>
              <a 
                href="tel:+919007984789" 
                className="action-btn call-btn"
              >
                <span className="btn-icon">📞</span>
                Call Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;