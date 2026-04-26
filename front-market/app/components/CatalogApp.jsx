"use client";

import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faStar, faStarHalfStroke } from "@fortawesome/free-solid-svg-icons";
import { faStar as faStarEmpty } from "@fortawesome/free-regular-svg-icons";
import "@/app/lib/fontawesome";

function StarRating({ rating }) {
  const stars = [];
  const r = Number(rating) || 0;

  for (let i = 1; i <= 5; i++) {
    if (r >= i) {
      stars.push(<FontAwesomeIcon key={i} icon={faStar} className="star-filled" />);
    } else if (r >= i - 0.5) {
      stars.push(<FontAwesomeIcon key={i} icon={faStarHalfStroke} className="star-filled" />);
    } else {
      stars.push(<FontAwesomeIcon key={i} icon={faStarEmpty} className="star-empty" />);
    }
  }

  return <div className="catalog_rating">{stars} <span>({r})</span></div>;
}

export default function CatalogApp({
  product,
  styles,
  links = true,
  children,
}) {
  return (
    <div className="catalog">
      <div className="catalog_wrapper">
        {product.map((item, i) => (
          <div
            key={i}
            className="catalog_item"
            style={styles ? { marginRight: styles } : undefined}
          >
            <div className="catalog_item_title">{item.name}</div>
            <div className="catalog_item_img">
              <img src={item.img} alt={item.name} />
            </div>
            <div className="catalog_item_text">
              <div className="catalog_item_descr">
                <ul>
                  {item.option?.map((op, idx) => (
                    <li key={idx}>{op}</li>
                  ))}
                </ul>
              </div>
              <div className="catalog_item_info">
                <ul>
                  {item.corpus && <li>{item.corpus}</li>}
                  {item.size && <li>{item.size}</li>}
                  {item.color && <li>{item.color}</li>}
                  {item.battery && <li>{item.battery}</li>}
                  {item.tips && <li>{item.tips}</li>}
                </ul>
              </div>
            </div>
            {(item.averageRating > 0 || item.comments?.length > 0) && (
              <StarRating rating={item.averageRating} />
            )}
            <div className="catalog_next">
              <div className="catalog_price">{item.price}тг</div>
              {children}
              {links && (
                <Link href={`/product/${item.id}`} className="catalog_arrow">
                  <FontAwesomeIcon icon={faArrowRight} />
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
