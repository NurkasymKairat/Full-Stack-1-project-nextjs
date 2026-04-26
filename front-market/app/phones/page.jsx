"use client";

import { faApple } from "@fortawesome/free-brands-svg-icons";
import GadjetApp from "@/app/components/GadjetApp";
import { useProducts } from "@/app/lib/ProductsContext";
import "@/app/lib/fontawesome";

export default function PhonePage() {
  const { phones } = useProducts();

  return (
    <GadjetApp
      icons={faApple}
      title="IPHONE 14 PRO"
      subtitle="Получите новые впечатления"
      images="/img/phones.png"
      phones={phones}
    />
  );
}
