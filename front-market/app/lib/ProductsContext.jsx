"use client";

import { createContext, useContext, useState, useEffect, useMemo } from "react";
import { apiFetch } from "./api";
import { mockProducts } from "./mockProducts";

const ProductsContext = createContext(null);

export function ProductsProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    apiFetch("/products")
      .then((data) => {
        if (!cancelled) setProducts(data);
      })
      .catch(() => {
        if (!cancelled) setProducts(mockProducts);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const phones = useMemo(() => products.filter((p) => p.category === "phones" || (!p.category && p.id <= 5)), [products]);
  const drones = useMemo(() => products.filter((p) => p.category === "drones" || (!p.category && p.id > 5 && p.id < 10)), [products]);
  const ipads = useMemo(() => products.filter((p) => p.category === "ipads" || (!p.category && p.id > 9 && p.id < 13)), [products]);
  const watches = useMemo(() => products.filter((p) => p.category === "watches" || (!p.category && p.id > 12)), [products]);

  const shuffled = useMemo(() => [...products].sort(() => Math.random() - 0.5), [products]);

  return (
    <ProductsContext.Provider value={{ products, phones, drones, ipads, watches, shuffled, loading }}>
      {children}
    </ProductsContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductsContext);
  if (!context) throw new Error("useProducts must be used within ProductsProvider");
  return context;
}
