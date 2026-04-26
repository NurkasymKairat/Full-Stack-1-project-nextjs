"use client";

import { useState, useMemo } from "react";
import CatalogApp from "./CatalogApp";

const tabs = ["Все", "Телефоны", "Дроны", "Айпады", "Часы"];

export default function AllCatalog({ products }) {
  const [activeTab, setActiveTab] = useState(0);

  const phoneItems = useMemo(() => products.filter((item) => item.category === "phones" || (!item.category && item.id <= 5)), [products]);
  const dronesItems = useMemo(() => products.filter((item) => item.category === "drones" || (!item.category && item.id > 5 && item.id < 10)), [products]);
  const ipadsItems = useMemo(() => products.filter((item) => item.category === "ipads" || (!item.category && item.id > 9 && item.id < 13)), [products]);
  const watchesItems = useMemo(() => products.filter((item) => item.category === "watches" || (!item.category && item.id > 12)), [products]);
  const shuffled = useMemo(() => [...products].sort(() => Math.random() - 0.5), [products]);

  const listItems = () => {
    switch (activeTab) {
      case 1:
        return phoneItems;
      case 2:
        return dronesItems;
      case 3:
        return ipadsItems;
      case 4:
        return watchesItems;
      default:
        return shuffled;
    }
  };

  return (
    <div id="catalog" className="products">
      <div className="container">
        <div className="products_info">
          <div className="products_title">Каталог товаров</div>
          <div className="products_tabs">
            {tabs.map((tab, index) => (
              <a
                key={index}
                className={activeTab === index ? "products_acitve" : ""}
                onClick={() => setActiveTab(index)}
              >
                {tab}
              </a>
            ))}
          </div>
        </div>

        <CatalogApp product={listItems()} />
      </div>
    </div>
  );
}
