"use client";

import { useState, useEffect, useCallback } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import "@/app/lib/fontawesome";

const slides = [
  {
    drones: "/img/drones/dj1.png",
    title: "DJI Mavic Air",
    text: "32 MP Sphere Panoramas Foldable & Portable 3-Axis Gimbal & 2K Camera",
    price: "310.000тг",
  },
  {
    drones: "/img/drones/dj3.png",
    title: "DJI Mavic pro",
    text: "32 MP Sphere Panoramas Foldable & Portable 10km 3-Axis Gimbal & 4K Camera",
    price: "350.000тг",
  },
  {
    drones: "/img/drones/dj2.png",
    title: "DJI Mavic pro 2",
    text: "64 MP Sphere Panoramas Foldable & Zoom 100x 3-Axis Gimbal & 4K Camera",
    price: "540.000тг",
  },
  {
    drones: "/img/drones/dj4.png",
    title: "DJI Mavic pro 3",
    text: "5.1K Video Recording DCI 4K/120fps Supports Apple ProRes 10-bit D-Log HLG Night Shots Video",
    price: "820.000тг",
  },
];

export default function IntroApp() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, [next]);

  const slide = slides[current];

  return (
    <section className="intro">
      <div className="container">
        <div className="intro_wrapper">
          <div className="intro_info">
            <div className="intro_title">
              <h1>
                Яркие гаджеты <br />
                на любой вкус и день
              </h1>
            </div>
            <div className="intro_subtitle">
              Мы собрали лучшие гаджеты от лучших брендов, чтобы порадовать вас
              свежими <br />
              новинками digital-рынка.
            </div>
            <a href="#catalog" className="intro_btn">
              <button>Смотреть каталог</button>
            </a>
          </div>

          <div className="intro_carousel">
            <button
              className="intro_arrow intro_arrow_left"
              onClick={prev}
            >
              <FontAwesomeIcon icon={faArrowLeft} />
            </button>

            <div className="intro_slide">
              <img
                className="intro_img"
                src="/img/bg/slider_bg.png"
                alt="background"
              />
              <img
                className="intro_drones"
                src={slide.drones}
                alt={slide.title}
              />
              <div className="intro_slider">
                <h3>{slide.title}</h3>
                <div className="intro_text">{slide.text}</div>
                <div className="intro_price">{slide.price}</div>
              </div>
            </div>

            <button
              className="intro_arrow intro_arrow_right"
              onClick={next}
            >
              <FontAwesomeIcon icon={faArrowRight} />
            </button>

            <div className="intro_dots">
              {slides.map((_, i) => (
                <button
                  key={i}
                  className={`intro_dot${i === current ? " intro_dot_active" : ""}`}
                  onClick={() => setCurrent(i)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
