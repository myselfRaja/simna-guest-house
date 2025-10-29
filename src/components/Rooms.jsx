import React from "react";
import './Rooms.css'
const Rooms = () => {
  const rooms = [
    { 
      id: 1, 
      name: "Deluxe Triple Room", 
      price: 1000, 
      capacity: 2,
      image: "/room1.webp",
      size: "Large"
    },
    { 
      id: 2, 
      name: "Standard Double Room", 
      price: 1000, 
      capacity: 2,
      image: "/room2.webp",
      size: "Medium"
    },
    { 
      id: 3, 
      name: "Premium Double Room", 
      price: 1100, 
      capacity: 2,
      image: "/room3.webp",
      size: "Medium"
    },
    { 
      id: 4, 
      name: "Family Suite", 
      price: 1200, 
      capacity: 3,
      image: "/room4.webp",
      size: "Extra Large"
    },
  ];

  const amenities = ["AC", "TV", "WiFi", "Geyser", "Attached Bathroom", "24/7 Water", "RO Filter"];
  const whatsapp = "91XXXXXXXXXX";

  return (
    <section id="rooms" className="rooms-section">
      <div className="rooms-container">
        <div className="rooms-header">
          <h2 className="rooms-title">Our Rooms & Suites</h2>
          <p className="rooms-subtitle">All rooms include: {amenities.join(", ")}</p>
        </div>
        
        <div className="rooms-grid">
          {rooms.map((room) => (
            <div key={room.id} className="room-card">
              <div className="room-image">
                <img
                  src={room.image}
                  alt={room.name}
                  onError={(e) => {
                    e.target.src = `https://via.placeholder.com/400x250/667eea/white?text=${room.name.replaceAll(" ", "+")}`;
                  }}
                />
                <div className="room-badge">₹{room.price}/night</div>
                <div className="room-overlay">
                  <span className="room-size">{room.size} Size</span>
                </div>
              </div>
              
              <div className="room-content">
                <h3 className="room-name">{room.name}</h3>
                
                <div className="room-details">
                  <div className="detail-item">
                    <span className="detail-icon">👥</span>
                    <span>Up to {room.capacity} persons</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-icon">📐</span>
                    <span>{room.size}</span>
                  </div>
                </div>

                <div className="all-amenities">
                  <p className="amenities-title">All Rooms Include:</p>
                  <div className="amenities-grid">
                    {amenities.slice(0, 4).map((amenity, index) => (
                      <span key={index} className="amenity-item">✓ {amenity}</span>
                    ))}
                  </div>
                </div>
                
                <a
                  href={`https://wa.me/${whatsapp}?text=Hi, I'm interested in ${room.name} at ₹${room.price}/night`}
                  className="book-now-btn"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="btn-icon">💬</span>
                  Book on WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Rooms;