import Footer from "./components/Footer";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import OverNavbar from "./components/OverNavbar";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Us from "./pages/aboutUs/Us";
import Services from "./pages/services/Services";
import ContactForm from "./pages/contact/Contact";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import ScrollToTop from "./ScrollToTop";

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true, // only animate once
    });
  }, []);
  return (
    <div>
      <Router>
        <ScrollToTop />
        <OverNavbar />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/aboutus" element={<Us />} />
          <Route path="/services" element={<Services />} />
          <Route path="/Contact" element={<ContactForm />} />
        </Routes>
        <Footer />
      </Router>
    </div>
  );
}

export default App;
