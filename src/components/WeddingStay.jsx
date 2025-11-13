import React from "react";
import "./Facilities.css";

const WeddingStay = () => {
  return (
    <section id="wedding-stay" className="wedding-stay-section">
      <div className="wedding-stay-container">
        <h2 className="wedding-stay-title">🎉 Wedding Guest Stay</h2>
        <p className="wedding-stay-subtitle">
          Ideal for wedding guests — clean rooms, simple pricing, and a comfortable stay.
        </p>

        <div className="wedding-stay-grid">
          {/* === Card 1 === */}
          <div className="wedding-card">
            <div className="wedding-card-icon">💰</div>
            <h3 className="wedding-card-title">Room Price</h3>
            <p className="wedding-card-text">₹1000 per room per night</p>
          </div>

          {/* === Card 2 === */}
          <div className="wedding-card">
            <div className="wedding-card-icon">🛏️</div>
            <h3 className="wedding-card-title">Total Rooms</h3>
            <p className="wedding-card-text">4 fully furnished rooms available</p>
          </div>

          {/* === Card 3 === */}
          <div className="wedding-card">
            <div className="wedding-card-icon">👨‍👩‍👧‍👦</div>
            <h3 className="wedding-card-title">Guest Capacity</h3>
            <p className="wedding-card-text">Up to 15 guests comfortably</p>
          </div>

          {/* === Card 4 === */}
          <div className="wedding-card">
            <div className="wedding-card-icon">📍</div>
            <h3 className="wedding-card-title">Location</h3>
            <p className="wedding-card-text">Near New Market Area, Kolkata</p>
          </div>
        </div>

        <div className="wedding-stay-cta">
          <a
            href="https://wa.me/919007984789?text=Hi%20I%20want%20to%20book%20Wedding%20Guest%20Stay%20(%E2%82%B91000%2Froom)%20for%20up%20to%2015%20guests."
            target="_blank"
            rel="noreferrer"
          >
            Book on WhatsApp 💬
          </a>
        </div>
      </div>
    </section>
  );
};

export default WeddingStay;
