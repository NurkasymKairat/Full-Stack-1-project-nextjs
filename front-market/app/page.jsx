"use client";

import IntroApp from "./components/IntroApp";
import SliderApp from "./components/SliderApp";
import BlankApp from "./components/BlankApp";
import AllCatalog from "./components/AllCatalog";
import AboutApp from "./components/AboutApp";
import FooterApp from "./components/FooterApp";
import Loader from "./components/Loader";
import { useProducts } from "./lib/ProductsContext";

export default function HomePage() {
  const { products, loading } = useProducts();

  return (
    <div>
      {loading && <Loader />}
      <IntroApp />
      <SliderApp products={products} />
      <BlankApp />
      <AllCatalog products={products} />
      <AboutApp />
      <FooterApp />
    </div>
  );
}
