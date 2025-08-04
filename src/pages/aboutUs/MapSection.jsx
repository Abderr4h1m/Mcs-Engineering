// components/GoogleMapEmbed.jsx
import React from "react";
import "./map.css";

const GoogleMapEmbed = () => {
  return (
    <div className="map-wrapper">
      <h2 className="map-title">📍 MCS Engineering Location</h2>
      <div className="map-container">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d33157.14258338943!2d-7.395848999999999!3d33.704505!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda7b655ec26cd7f%3A0xb7217dc13df110e8!2sMCS%20ENGINEERING!5e1!3m2!1sar!2sma!4v1753825701961!5m2!1sar!2sma"
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="MCS Engineering Location"
        ></iframe>
      </div>
    </div>
  );
};

export default GoogleMapEmbed;
