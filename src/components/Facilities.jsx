import React from "react";
import WeddingStay from "./WeddingStay";
import "./Facilities.css";

const Facilities = () => {
  const facilities = [
    { name: "WiFi", icon: "📶", description: "High-speed internet access" },
    { name: "AC", icon: "❄️", description: "Air conditioned rooms" },
    { name: "TV", icon: "📺", description: "LED television with channels" },
    { name: "Filtered RO Water", icon: "💧", description: "Pure drinking water" },
    { name: "24hr Electricity & Water", icon: "⚡", description: "Round the clock supply" },
    { name: "Western Toilet", icon: "🚽", description: "Modern sanitation" },
    { name: "Water Geyser", icon: "🔥", description: "Hot water 24/7" },
    { name: "Couple Friendly", icon: "👫", description: "Safe & welcoming" },
    { name: "Security", icon: "🔒", description: "CCTV surveillance" },
    { name: "House Keeping", icon: "🧹", description: "Daily cleaning service" },
    { name: "Luggage Storage", icon: "🎒", description: "Safe baggage keeping" },
    { name: "Parking", icon: "🅿️", description: "Vehicle parking space" },
  ];

  return (
    <section id="facilities" className="facilities-section">
      <div className="facilities-container">
        {/* === Header === */}
        <div className="facilities-header">
          <h2 className="facilities-title">Our Facilities</h2>
          <p className="facilities-subtitle">
            Everything you need for a comfortable stay
          </p>
        </div>

        {/* === Facilities Grid === */}
        <div className="facilities-grid">
          {facilities.map((facility, index) => (
            <div key={index} className="facility-card">
              <div className="facility-icon">{facility.icon}</div>
              <div className="facility-content">
                <h3 className="facility-name">{facility.name}</h3>
                <p className="facility-description">{facility.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ✅ Wedding Stay Section — placed after all facilities */}
        <div className="wedding-stay-wrapper">
  <WeddingStay />
</div>

      </div>
    </section>
  );
};

export default Facilities;
