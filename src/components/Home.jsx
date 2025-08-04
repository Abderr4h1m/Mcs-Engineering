import Header from "./Header";
import Links from "./Links";
import Solutions from "./OurSolutions/Solutions";
import Produits from "./Produits/Produits";
import Partenaires from "./Partenaires/Partenaires";
import { Link } from "react-router-dom";
import "./header.css";
import Partners from "./Partners/Partners";
import GoogleMapEmbed from "../pages/aboutUs/MapSection";
const Home = () => {
  return (
    <>
      <Header />
      <Links />
      <Solutions />
      <Produits />
      <Partenaires />
      <Partners />
      <div className="underButtons">
        <Link to="/services">
          <button>Votre Services</button>
        </Link>
        <Link to="/aboutus">
          <button>Qui nous sommes ?</button>
        </Link>
      </div>
      <GoogleMapEmbed />
    </>
  );
};

export default Home;
