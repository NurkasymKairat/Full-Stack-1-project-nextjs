"use client";

import { faApple } from "@fortawesome/free-brands-svg-icons";
import GadjetApp from "@/app/components/GadjetApp";
import { useProducts } from "@/app/lib/ProductsContext";
import "@/app/lib/fontawesome";

export default function IpadPage() {
  const { ipads } = useProducts();

  return (
    <GadjetApp
      icons={faApple}
      title="iPad Pro 2022"
      subtitle="Получите новые впечатления"
      images="/img/ipades.png"
      phones={ipads}
    />
  );
}
