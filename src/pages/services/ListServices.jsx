import React, { useState } from "react";
import "./sercards.css";
import { GoArrowUpRight, GoX } from "react-icons/go";

const SerCards = () => {
  // Detailed info for each service
  const serviceDetails = {
    "ACCÈS À DISTANCE": {
      title: "ACCÈS À DISTANCE",
      description:
        "Permet de surveiller et contrôler les équipements industriels à distance via des connexions sécurisées, idéal pour la maintenance préventive et la réduction des interventions sur site.",
      features: [
        "Accès sécurisé",
        "Surveillance en temps réel",
        "Intégration avec IoT",
      ],
    },
    "GESTION D'ÉNERGIE": {
      title: "GESTION D'ÉNERGIE",
      description:
        "Solutions intelligentes pour optimiser la consommation énergétique, détecter les fuites et générer des rapports de performance énergétique.",
      features: [
        "Monitoring en temps réel",
        "Alertes de consommation",
        "Reporting automatisé",
      ],
    },
    "RÉSEAUX ETHERNET": {
      title: "RÉSEAUX ETHERNET",
      description:
        "Mise en place de réseaux industriels robustes et fiables, adaptés aux environnements exigeants, avec redondance et haute disponibilité.",
      features: [
        "Topologie redondante",
        "Switchs industriels",
        "Fibre optique",
      ],
    },
    "TRANSMISSION RADIO": {
      title: "TRANSMISSION RADIO",
      description:
        "Communication sans fil fiable sur de longues distances, parfaite pour les zones rurales ou difficiles d'accès, sans besoin de câblage.",
      features: ["Portée longue distance", "Faible latence", "Sécurité RF"],
    },
    "PASSERELLE DE COMMUNICATION": {
      title: "PASSERELLE DE COMMUNICATION",
      description:
        "Intégration transparente entre différents protocoles et systèmes (Modbus, OPC UA, MQTT), permettant l'interopérabilité dans l'industrie 4.0.",
      features: [
        "Conversion de protocoles",
        "Edge computing",
        "Sécurité réseau",
      ],
    },
    "ACQUISITION DE DONNÉES": {
      title: "ACQUISITION DE DONNÉES",
      description:
        "Collecte, stockage et analyse des données en temps réel à partir de capteurs et automates, pour une prise de décision rapide et éclairée.",
      features: [
        "Historisation",
        "Visualisation en temps réel",
        "Alertes programmables",
      ],
    },
  };

  const [selectedService, setSelectedService] = useState(null);

  const handleCardClick = (title) => {
    setSelectedService(serviceDetails[title]);
  };

  const closeDetails = () => {
    setSelectedService(null);
  };

  const cardsData = [
    {
      img: "/DISTANCE.jpg",
      title: "ACCÈS À DISTANCE",
      href: "#",
    },
    {
      img: "/air.jpg",
      title: "GESTION D'ÉNERGIE",
      href: "#",
    },
    {
      img: "/services.jpeg",
      title: "RÉSEAUX ETHERNET",
      href: "#",
    },
    {
      img: "/radio.jpg",
      title: "TRANSMISSION RADIO",
      href: "#",
    },
    {
      img: "/passerelle.jpeg",
      title: "PASSERELLE DE COMMUNICATION",
      href: "#",
    },
    {
      img: "/cabels.jpeg",
      title: "ACQUISITION DE DONNÉES",
      href: "#",
    },
  ];

  return (
    <div id="" className="services-container">
      {selectedService && (
        <div className="services-details-panel">
          <div className="services-details-content">
            <button className="services-close-btn" onClick={closeDetails}>
              <GoX size={24} />
            </button>
            <h2>{selectedService.title}</h2>
            <p className="services-details-description">
              {selectedService.description}
            </p>
            <h3>Fonctionnalités :</h3>
            <ul className="services-features-list">
              {selectedService.features.map((feature, idx) => (
                <li key={idx}>{feature}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
      <div className="services-container-width">
        <h2 data-aos="fade-down-right" className="section-title">
          Nos Services
        </h2>
        <div data-aos="fade-down-right" className="underline"></div>
        <div className="services-sercards-wrapper">
          {cardsData.map((card, index) => (
            <a
              key={index}
              href={card.href}
              className="services-card"
              onClick={(e) => {
                e.preventDefault();
                handleCardClick(card.title);
              }}
              data-aos="zoom-out"
            >
              <div className="services-image-container">
                <img
                  src={card.img}
                  alt={card.title}
                  className="services-image"
                />
                <div className="services-gradient-overlayy"></div>
              </div>
              <div className="services-content">
                <h3 className="services-title">{card.title}</h3>
                <GoArrowUpRight className="services-arrow-icon" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SerCards;
