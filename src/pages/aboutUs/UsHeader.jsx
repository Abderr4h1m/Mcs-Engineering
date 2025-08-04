import React, { useState, useEffect } from "react";
import "./us.css";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const images = [
  {
    url: "/headerAbout.jpeg",
    title: "Qui nous sommes",
  },
];

const UsHeader = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showCaption, setShowCaption] = useState(false);

  const goToNextSlide = () => {
    setShowCaption(false);
    setCurrentSlide((prev) => (prev + 1) % images.length);
    startCaptionTimer(); // Restart caption on navigation
  };

  const goToPrevSlide = () => {
    setShowCaption(false);
    setCurrentSlide((prev) => (prev - 1 + images.length) % images.length);
    startCaptionTimer();
  };

  const startCaptionTimer = () => {
    // Fade in after 3s, stay visible for 5s
    setTimeout(() => {
      setShowCaption(true);
    }, 3000); // Faster fade-in
  };

  useEffect(() => {
    // Auto-slide every 8 seconds
    const autoSlideTimer = setInterval(goToNextSlide, 8000);

    // Start first caption timer
    startCaptionTimer();

    return () => {
      clearInterval(autoSlideTimer);
    };
  }, [currentSlide]); // Re-trigger caption timer when slide changes

  return (
    <div className="header-carousel">
      {/* Slides */}
      <div
        className="carousel-track"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {images.map((image, idx) => (
          <div className="carousel-slide" key={idx}>
            <img
              src={image.url}
              alt={`Slide ${idx + 1}`}
              className="carousel-image"
            />
            <div className="gradient-overlay"></div>

            {/* Caption with conditional class */}
            {idx === currentSlide && (
              <div
                className={`carousel-caption ${showCaption ? "visible" : ""}`}
              >
                <h2>{image.title}</h2>
                <p>{image.description}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button className="carousel-btn prev" onClick={goToPrevSlide}>
        <FaChevronLeft />
      </button>
      <button className="carousel-btn next" onClick={goToNextSlide}>
        <FaChevronRight />
      </button>

      {/* Indicators */}
      <div className="carousel-indicators">
        {images.map((_, idx) => (
          <div
            key={idx}
            className={`indicator-dot ${idx === currentSlide ? "active" : ""}`}
            onClick={() => {
              setCurrentSlide(idx);
              setShowCaption(false);
              startCaptionTimer();
            }}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default UsHeader;
