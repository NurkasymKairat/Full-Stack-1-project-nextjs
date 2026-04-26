"use client";

import GadjetApp from "@/app/components/GadjetApp";
import { useProducts } from "@/app/lib/ProductsContext";

export default function DronePage() {
  const { drones } = useProducts();

  return (
    <GadjetApp
      title="DJI Mavick Air 2"
      subtitle="Пополните свой видеоблог вместе с DJI"
      images="/img/drne.png"
      phones={drones}
    />
  );
}
