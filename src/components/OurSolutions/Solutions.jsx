import React from "react";
import "./solutiions.css";

const solutionsData = [
  {
    title: "Remote Maintenence",
    img: "/remote.jpeg",
  },
  {
    title: "Caméra de Surveillance",
    img: "/somthing.jpeg",
  },
  {
    title: "Systèmes anti-intrusion",
    img: "/Systèmes.jpg",
  },
  {
    title: "Solutions de détection d’incendie, etc",
    img: "/détection.jpg",
  },
  {
    title: "Armoire électrique industrielle",
    img: "/armoire.jpeg",
  },
  {
    title: "IoT",
    img: "/IoT.jpg",
  },
];

const Solutions = () => {
  return (
    <div id="solutions" className="solutions">
      <div className="solutions-container">
        <h2 data-aos="zoom-out" className="section-title">
          Our Solutions
        </h2>
        <div className="underline"></div>
        <div className="solutions-grid">
          {solutionsData.map((item, index) => (
            <div className="solution-card-wrapper" key={index}>
              <div className="solution-card">
                <img src={item.img} alt={item.title} />
                <div className="card-overlay">
                  <h3>{item.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Solutions;
