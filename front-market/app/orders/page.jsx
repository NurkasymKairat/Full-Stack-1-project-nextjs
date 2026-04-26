"use client";

import { useState, useEffect } from "react";
import { useCart } from "@/app/lib/CartContext";
import { useAuth } from "@/app/lib/AuthContext";
import { apiFetch } from "@/app/lib/api";

export default function OrdersPage() {
  const { orders, hydrated } = useCart();
  const { user, token } = useAuth();
  const [serverPurchases, setServerPurchases] = useState([]);

  useEffect(() => {
    if (!token) return;

    apiFetch("/purchases")
      .then((data) => setServerPurchases(data))
      .catch(() => {});
  }, [token]);

  if (!hydrated) return null;

  if (!user) {
    return (
      <div className="orders">
        <div className="container">
          <h2>История заказов</h2>
          <div className="no-orders">
            Войдите в аккаунт чтобы просмотреть историю заказов
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="orders">
      <div className="container">
        <h2>История заказов</h2>

        {orders.length > 0 && (
          <div className="orders-list">
            {orders.map((order) => (
              <div key={order.id} className="order-item">
                <div>Заказ #{order.id}</div>
                <div>Сумма: {order.total} тг</div>
                <div>Статус: {order.status}</div>
                <div>
                  Дата: {new Date(order.created_at).toLocaleDateString()}
                </div>
                <div>Телефон: {order.phone}</div>
                <div>Email: {order.email}</div>
                {order.items.map((item) => (
                  <div key={item.id} className="order-item-details">
                    Продукт: {item.product_name}, Кол-во: {item.quantity},
                    Цена: {item.price} тг
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}

        {serverPurchases.length > 0 && (
          <>
            <h3 style={{ marginTop: "2rem" }}>Покупки на сервере</h3>
            <div className="orders-list">
              {serverPurchases.map((p) => (
                <div key={p.id} className="order-item">
                  <div>{p.productName}</div>
                  <div>Цена: {p.price} тг</div>
                  <div>Дата: {new Date(p.purchaseDate).toLocaleDateString()}</div>
                </div>
              ))}
            </div>
          </>
        )}

        {orders.length === 0 && serverPurchases.length === 0 && (
          <div className="no-orders">Нет заказов</div>
        )}
      </div>
    </div>
  );
}
