"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import CatalogApp from "./CatalogApp";
import "@/app/lib/fontawesome";

export default function GadjetApp({
  icons,
  title,
  subtitle,
  images,
  phones,
}) {
  return (
    <section className="gadjet">
      <div className="container">
        <div className="gadjet_wrapper">
          <div className="gadjet_items">
            <div className="gadjet_info">
              <div className="gadjet_title">
                {icons && <FontAwesomeIcon icon={icons} />} {title}
              </div>
              <div className="gadjet_subtitle">{subtitle}</div>
            </div>
            <div className="gadjet_img">
              <img src={images} alt={title} />
            </div>
          </div>
        </div>
        <CatalogApp product={phones} />
      </div>
    </section>
  );
}
