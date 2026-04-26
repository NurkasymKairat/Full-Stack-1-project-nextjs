"use client";

import { faApple } from "@fortawesome/free-brands-svg-icons";
import GadjetApp from "@/app/components/GadjetApp";
import { useProducts } from "@/app/lib/ProductsContext";
import "@/app/lib/fontawesome";

export default function WatchPage() {
  const { watches } = useProducts();

  return (
    <GadjetApp
      icons={faApple}
      title="Watch Ultra"
      subtitle="Попробуйте новые суперсовременные часы"
      images="/img/watches.png"
      phones={watches}
    />
  );
}
