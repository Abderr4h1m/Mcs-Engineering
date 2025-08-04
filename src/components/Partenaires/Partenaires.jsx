// src/components/Partenaires.jsx
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { GoArrowUpRight } from "react-icons/go";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./Partenaires.css"; // Create this CSS file

const cardData = [
  {
    img: "/partners-logo3.png",
    title: "RG2I",
  },
  {
    img: "/partners-logo5.png",
    title: "HMS Networks",
  },
  {
    img: "/partners-logo1.png",
    title: "Metz Connect",
  },
  {
    img: "/partners-logo2.jpg",
    title: "Nke Watteco",
  },
  {
    img: "/partner1.png",
    title: "Adeunis",
  },
  {
    img: "/partners-logo6.png",
    title: "ECO-Adapt",
  },
  {
    img: "/partner2.png",
    title: "Enless Wireless",
  },
];

const Partenaires = () => {
  return (
    <div id="partenaires" className="container">
      <h2 className="section-title">Nos Partenaires</h2>
      <div className="underline"></div>
      <div className="card-wrapper">
        <Swiper
          modules={[Navigation, Pagination]}
          loop={true}
          spaceBetween={30}
          pagination={{
            clickable: true,
            dynamicBullets: true,
          }}
          navigation={{
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
          }}
          breakpoints={{
            0: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {cardData.map((card, i) => (
            <SwiperSlide key={i} className="card-item">
              <a
                data-aos="fade-up"
                data-aos-anchor-placement="top-bottom"
                href="#"
                className="card-link"
              >
                <div className="card-image-wrapper">
                  <img src={card.img} alt="Card" className="card-image" />
                </div>
                <h2 className="card-title">{card.title}</h2>
                <button className="card-button material-symbols-rounded">
                  <GoArrowUpRight />
                </button>
              </a>
            </SwiperSlide>
          ))}
        </Swiper>
        {/* Navigation buttons */}
      </div>
    </div>
  );
};

export default Partenaires;
