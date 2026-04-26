"use client";

import { useRef } from "react";
import CatalogApp from "./CatalogApp";

export default function SliderApp({ products }) {
  const trackRef = useRef(null);

  const hotProducts = products.filter((item) => item.id % 2 !== 0);

  const scrollLeft = () => {
    if (trackRef.current) {
      trackRef.current.scrollBy({ left: -300, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (trackRef.current) {
      trackRef.current.scrollBy({ left: 300, behavior: "smooth" });
    }
  };

  if (hotProducts.length === 0) return null;

  return (
    <section className="slider">
      <div className="container">
        <div className="slider_title">Горячие поступления</div>
        <div className="slider_wrapper">
          <div className="slider_container">
            <button
              className="slider_nav slider_nav_prev"
              onClick={scrollLeft}
            />
            <div className="slider_track" ref={trackRef}>
              <CatalogApp
                product={hotProducts}
                styles="2rem"
                links={true}
              />
            </div>
            <button
              className="slider_nav slider_nav_next"
              onClick={scrollRight}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
