import React, { useState, useEffect } from "react";
import "./Header.css";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const images = [
  {
    url: "header4.jpeg",
    title: "Découvrez nos Services",
    description: "20 Ans d'Expérience",
  },
  {
    url: "header2.jpeg",
    title: "Qualité Premium",
    description: "Découvrez les meilleurs produits de leur catégorie",
  },
  {
    url: "header3.jpeg",
    title: "Solutions Innovantes",
    description: "Technologie de pointe pour répondre à vos besoins",
  },
];

const Header = () => {
  const [index, setIndex] = useState(0);
  const [showText, setShowText] = useState(false);

  const nextSlide = () => {
    setShowText(false);
    setIndex((prev) => (prev + 1) % images.length);
    resetAnimation();
  };

  const prevSlide = () => {
    setShowText(false);
    setIndex((prev) => (prev - 1 + images.length) % images.length);
    resetAnimation();
  };

  const resetAnimation = () => {
    setTimeout(() => {
      setShowText(true);
    }, 3000);
  };

  useEffect(() => {
    const autoSlide = setInterval(nextSlide, 8000);
    const textTimer = setTimeout(() => {
      setShowText(true);
    }, 1000);

    return () => {
      clearInterval(autoSlide);
      clearTimeout(textTimer);
    };
  }, []);

  return (
    <div className="slider-container">
      <div
        className="slider-track"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {images.map((image, i) => (
          <div className="slide" key={i}>
            <img src={image.url} alt={`Slide ${i + 1}`} className="slide-img" />
            <div className="gradient-overlayes"></div>
            {showText && i === index && (
              <div className="slide-content">
                <h2>{image.title}</h2>
                <p>{image.description}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      <button className="nav-button prev" onClick={prevSlide}>
        <FaChevronLeft />
      </button>
      <button className="nav-button next" onClick={nextSlide}>
        <FaChevronRight />
      </button>

      <div className="dot-indicator">
        {images.map((_, i) => (
          <div
            key={i}
            className={`dot ${i === index ? "active" : ""}`}
            onClick={() => {
              setIndex(i);
              setShowText(false);
              resetAnimation();
            }}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default Header;
