import React from "react";
import "./produits.css";

const produitsData = [
  {
    title: "Routeurs et modems",
    img: "/Routers.png",
  },
  {
    title: "IoT LoRaWAN Gateways",
    img: "/LG5120-removebg-preview.png",
  },
  {
    title: "Radio sans-fil",
    img: "/radio.png",
  },
  {
    title: "Avior Remote Control",
    img: "/Avior_09-removebg-preview.png",
  },
  {
    title: "Modules d'Entrées/Sorties",
    img: "/Modbus.png",
  },
  {
    title: "Passerelle Profibus vers Modbus TCP",
    img: "/Passerelle-removebg-preview.png",
  },
  {
    title: "PLCs and Telemetry",
    img: "/TM.png",
  },
  {
    title: "Compteur d'énergie multi-circuits sans fil",
    img: "/686806686287.png",
  },
];

const Produits = () => {
  return (
    <div id="products" className="produits">
      <div className="produits-conteneur">
        <h2 className="titre-section">Nos Produits</h2>
        <div className="soulignement"></div>
        <div className="grille-produits">
          {produitsData.map((produit, index) => (
            <div className="carte-produit" key={index}>
              <div
                data-aos="fade-up"
                data-aos-duration="2000"
                className="contenu-carte"
              >
                <img src={produit.img} alt={produit.titre} />
              </div>
              <h3 data-aos="fade-up" data-aos-duration="2000">
                {produit.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Produits;
