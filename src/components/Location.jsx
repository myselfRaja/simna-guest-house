import React from "react";

const Location = () => (
  <section id="location" className="py-5">
    <div className="container">
      <h2 className="mb-4">Location</h2>
      <div className="ratio ratio-16x9">
        <iframe
          src="https://www.google.com/maps?q=New+Market,+Kolkata&output=embed"
          title="Simna Guest House Location"
          style={{ border: 0 }}
          loading="lazy"
        ></iframe>
      </div>
    </div>
  </section>
);

export default Location;
