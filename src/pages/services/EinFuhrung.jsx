import React, { useEffect, useState } from "react";
import "./services.css";

const EinFuhrung = () => {
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowText(true);
    }, 2000); // 2 seconds

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="header-container">
      <div className="gradient-overlay"></div>
      <img src="/servicess.jpeg" alt="Header" className="header-image" />
      <h1 className={`fade-text ${showText ? "visible" : ""}`}>Services</h1>
    </div>
  );
};

export default EinFuhrung;
