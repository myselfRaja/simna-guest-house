import React, { useState } from "react";
import "./Gallery.css"

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const images = [
    "/gallery3.jpg",
    "/gallery4.jpg", 
    "/gallery5.jpg",
    "/room1.webp",
    "/room2.webp",
    "/gallery5.jpg", // Yeh image check karo
    "/gallery7.jpg",
    "/gallery8.jpg"
  ];

  const openModal = (imageSrc) => {
    setSelectedImage(imageSrc);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  // Image load error handle karne ke liye better function
  const handleImageError = (e, index) => {
    console.log(`Image ${index + 1} load failed: ${images[index]}`);
    e.target.src = `https://via.placeholder.com/400x300/667eea/white?text=Image+${index + 1}`;
    e.target.alt = `Placeholder for ${images[index]}`;
  };

  return (
    <section id="gallery" className="gallery-section">
      <div className="gallery-container">
        <div className="gallery-header">
          <h2 className="gallery-title">Photo Gallery</h2>
          <p className="gallery-subtitle">Take a visual tour of our beautiful guest house</p>
        </div>
        
        <div className="gallery-grid">
          {images.map((image, index) => (
            <div 
              key={index} 
              className="gallery-item"
              onClick={() => openModal(image)}
            >
              <img
                src={image}
                alt={`Simna Guest House ${index + 1}`}
                className="gallery-image"
                onError={(e) => handleImageError(e, index)}
                loading="lazy" // Better performance
              />
              <div className="gallery-overlay">
                <span className="zoom-icon">🔍</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal for enlarged image */}
      {selectedImage && (
        <div className="gallery-modal" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={closeModal}>×</button>
            <img 
              src={selectedImage} 
              alt="Enlarged view" 
              className="modal-image"
              onError={(e) => {
                e.target.src = `https://via.placeholder.com/800x600/667eea/white?text=Image+Not+Found`;
              }}
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;