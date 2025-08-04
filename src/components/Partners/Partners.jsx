import React from "react";
import "./Partners.css";

const Partners = () => {
  const partners = [
    { img: "./oncf.png" }, // ONCF
    { img: "./vivo-new-logo.png" }, // Vivo Energy // Samir
    { img: "./logo_marsa.png" }, // OCP
    { img: "./lesieu.png" }, // Lesieur Cristal
    { img: "./vinci.png" },
    { img: "./samit.png" },
    { img: "./LOGO2.png" },
    { img: "./logo--laprophan-w.png" },
    { img: "./afrikia.png" },
    { img: "./TMSA-Logo.png" },
  ];

  return (
    <section id="références" className="partnes-section">
      <div className="container">
        <h2 className="section-title-blue">Nos Références</h2>
        <div className="underline-blue"></div>
        <div className="partnes-grid">
          {partners.map((partner, index) => (
            <div className="partne-card" key={index}>
              <div className="partne-logo-container">
                <img src={partner.img} className="partne-logo" />
              </div>
              <p className="partne-name">{partner.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;
