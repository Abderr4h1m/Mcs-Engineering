import React, { useRef, useState } from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import emailjs from "@emailjs/browser";
import "./Contact.css";

const ContactForm = () => {
  const form = useRef();
  const [successMsg, setSuccessMsg] = useState("");
  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_e7ngkkr", // replace with your actual EmailJS service ID
        "template_o1ld45o", // replace with your template ID
        form.current,
        "X9hSFMOMwU2mPZbtz" // replace with your public key
      )
      .then((result) => {
        console.log("SUCCESS!", result.text);
        setSuccessMsg("Message envoyé avec succès !");
        setTimeout(() => {
          setSuccessMsg("");
        }, 6000);
      });

    e.target.reset(); // Clear the form
  };

  return (
    <div className="contact-container">
      <div className="content">
        <div className="left-side">
          <div className="details address">
            <FaMapMarkerAlt className="icon" />
            <div className="topic">Address</div>
            <div className="text-one">Mohammedia, Maroc</div>
            <div className="text-two">Central Park Imm M.N°21</div>
          </div>
          <div className="details phone">
            <FaPhoneAlt className="icon" />
            <div className="topic">Telephone</div>
            <div className="text-one">+212 523-304 402</div>
            <div className="text-two">+212 523-301 681</div>
          </div>
          <div className="details email">
            <FaEnvelope className="icon" />
            <div className="topic">Email</div>
            <div className="text-one">contact@mcs.ma</div>
          </div>
        </div>

        <div className="right-side">
          <div className="topic-text">Envoyez-nous un message</div>
          <p>
            Si vous avez du travail à me confier ou des questions concernant mon
            tutoriel, vous pouvez m’envoyer un message depuis ici. C’est un
            plaisir de vous aider.
          </p>

          <form ref={form} onSubmit={sendEmail}>
            <div className="input-box">
              <input
                type="text"
                name="user_name"
                placeholder="Entrez votre nom"
                required
              />
            </div>
            <div className="input-box">
              <input
                type="email"
                name="user_email"
                placeholder="Entrez votre e-mail"
                required
              />
            </div>
            <div className="input-box message-box">
              <textarea
                name="message"
                placeholder="Entrez votre message"
                required
              ></textarea>
            </div>
            {successMsg && (
              <div className={`success-message ${successMsg ? "show" : ""}`}>
                {successMsg}
              </div>
            )}
            <div className="button">
              <input type="submit" value="Envoyer" />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
