import React from "react";
import "./us.css";
import { href, Link } from "react-router-dom";

const AboutSection = () => {
  const aboutData = [
    {
      id: 1,
      title: "NOTRE HISTOIRE",
      href: "history",
      subtitle: "Expérience depuis 2004",
      image: "header2.jpeg",
      content:
        "Créée en 2004, MCS ENGINEERING a réussi le pari de devenir un partenaire privilégié dans les métiers de l'Informatique industrielle, Acquisition de données et Transport de l'information, des industries de toutes tailles, de la PME aux groupes nationaux.",
      buttonText: "En savoir plus",
    },
    {
      id: 2,
      title: "NOTRE EXPERTISE",
      href: "EXPERTISE",
      subtitle: "Spécialistes en informatique industrielle",
      image: "header3.jpeg",
      content:
        "Notre entreprise s'est diversifiée sur plusieurs activités qu'elle maîtrise parfaitement et qui joue un rôle nécessaire dans votre activité. Nous vous aiderons à mieux gérer votre entreprise en vous proposant des solutions adéquates à des problématiques diverses.",
      buttonText: "Découvrir",
    },
    {
      id: 3,
      title: "NOS DOMAINES D'INTERVENTION",
      href: "INTERVENTION",
      subtitle: "Solutions techniques complètes",
      image: "worker.jpeg",
      content:
        "MCS ENGINEERING présente ses services en Automatismes industriels et robotique, automatisation, supervision, et gestion de réseaux (énergie, fluides…), télécommunications, systèmes d'instrumentation et de contrôle, régulation de procédés industriels, Caméra vidéo surveillance, système d'analyse, réparation matériel de laboratoire, conception et réalisation de salles de contrôle commande.",
      buttonText: "Nos services",
    },
    {
      id: 4,
      title: "CONTACTEZ-NOUS",
      href: "CONTACTEZ",
      subtitle: "Une équipe à votre écoute",
      image: "services.jpeg",
      content:
        "Nous serions heureux d'entrer en relation avec vous et souhaitons recevoir prochainement votre ordre. N'hésitez pas à nous contacter, pour de plus amples informations. Nous restons à votre disposition pour vous rencontrer lors d'un rendez-vous fixé à votre convenance.",
      buttonText: "Nous contacter",
      link: "/contact",
    },
  ];

  return (
    <div className="about-sections-container">
      {aboutData.map((section, index) => (
        <section
          id={section.href}
          key={section.id}
          className={`about-us ${index % 2 === 0 ? "" : "reverse"}`}
        >
          <div className="about">
            <img
              data-aos="fade-right"
              data-aos-anchor="#example-anchor"
              data-aos-offset="1000"
              data-aos-duration="1000"
              src={section.image}
              className="pic"
              alt={section.title}
            />
            <div className="text">
              <h2
                data-aos="fade-left"
                data-aos-anchor="#example-anchor"
                data-aos-offset="1000"
                data-aos-duration="1000"
              >
                {section.title}
              </h2>
              <div
                data-aos="fade-left"
                data-aos-anchor="#example-anchor"
                data-aos-offset="1000"
                data-aos-duration="1000"
                className="underline"
              ></div>
              <h5
                data-aos="fade-left"
                data-aos-anchor="#example-anchor"
                data-aos-offset="1000"
                data-aos-duration="1000"
              >
                {section.subtitle.split("&")[0]}&{" "}
                <span>{section.subtitle.split("&")[1]}</span>
              </h5>
              <p
                data-aos="fade-left"
                data-aos-anchor="#example-anchor"
                data-aos-offset="1000"
                data-aos-duration="1000"
              >
                {section.content}
              </p>
              <div
                data-aos="fade-left"
                data-aos-anchor="#example-anchor"
                data-aos-offset="1000"
                data-aos-duration="1000"
                className="data"
              >
                <Link
                  data-aos="fade-left"
                  data-aos-anchor="#example-anchor"
                  data-aos-offset="1000"
                  data-aos-duration="1000"
                  to={section.link}
                  className="hire"
                >
                  {section.buttonText}
                </Link>
              </div>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
};

export default AboutSection;
