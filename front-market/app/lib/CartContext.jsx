"use client";

import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { useAuth } from "./AuthContext";

const CartContext = createContext(null);

const CART_KEY = "gadgetarium_cart";

function getOrdersKey(userId) {
  return userId ? `gadgetarium_orders_${userId}` : null;
}

function loadFromStorage(key, fallback) {
  if (typeof window === "undefined" || !key) return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage(key, value) {
  if (typeof window === "undefined" || !key) return;
  localStorage.setItem(key, JSON.stringify(value));
}

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [cartItems, setCartItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setCartItems(loadFromStorage(CART_KEY, []));
    setHydrated(true);
  }, []);

  useEffect(() => {
    const key = getOrdersKey(user?.id);
    setOrders(loadFromStorage(key, []));
  }, [user]);

  useEffect(() => {
    if (hydrated) saveToStorage(CART_KEY, cartItems);
  }, [cartItems, hydrated]);

  useEffect(() => {
    if (!hydrated || !user?.id) return;
    const key = getOrdersKey(user.id);
    saveToStorage(key, orders);
  }, [orders, hydrated, user]);

  const addToCart = useCallback((product, quantity = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product_id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product_id === product.id
            ? { ...item, quantity: Math.min(item.quantity + quantity, 5) }
            : item
        );
      }
      return [
        ...prev,
        {
          id: Date.now(),
          product_id: product.id,
          quantity,
          product: {
            id: product.id,
            name: product.name,
            img: product.img,
            price: product.price,
            color: product.color || "",
          },
        },
      ];
    });
  }, []);

  const removeFromCart = useCallback((productId) => {
    setCartItems((prev) => prev.filter((item) => item.product_id !== productId));
  }, []);

  const deleteCartItem = useCallback((itemId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== itemId));
  }, []);

  const updateQuantity = useCallback((itemId, newQuantity) => {
    if (newQuantity < 1 || newQuantity > 5) return;
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      )
    );
  }, []);

  const isInCart = useCallback(
    (productId) => cartItems.some((item) => item.product_id === productId),
    [cartItems]
  );

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const totalCount = cartItems.length;

  const totalPrice = cartItems.reduce((sum, item) => {
    const price = parseFloat(item.product?.price) || 0;
    return sum + price * item.quantity;
  }, 0);

  const createOrder = useCallback(
    (contactData) => {
      const order = {
        id: Date.now(),
        userId: user?.id || null,
        items: cartItems.map((item) => ({
          id: item.id,
          product_name: item.product.name,
          quantity: item.quantity,
          price: item.product.price,
        })),
        total: totalPrice,
        status: "Новый",
        created_at: new Date().toISOString(),
        phone: contactData.phone,
        email: contactData.email,
      };
      setOrders((prev) => [order, ...prev]);
      clearCart();
      return order;
    },
    [cartItems, totalPrice, clearCart, user]
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        orders,
        addToCart,
        removeFromCart,
        deleteCartItem,
        updateQuantity,
        isInCart,
        clearCart,
        totalCount,
        totalPrice,
        createOrder,
        hydrated,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
