"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngleLeft,
  faAngleRight,
  faTrashCan,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";
import { useCart } from "@/app/lib/CartContext";
import { useAuth } from "@/app/lib/AuthContext";
import { apiFetch } from "@/app/lib/api";
import "@/app/lib/fontawesome";

export default function CartPage() {
  const router = useRouter();
  const {
    cartItems,
    deleteCartItem,
    updateQuantity,
    totalCount,
    totalPrice,
    createOrder,
  } = useCart();
  const { user, token } = useAuth();

  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const increaseTotals = (item) => {
    if (item.quantity < 5) {
      updateQuantity(item.id, item.quantity + 1);
    }
  };

  const decreaseTotals = (item) => {
    if (item.quantity > 1) {
      updateQuantity(item.id, item.quantity - 1);
    }
  };

  const submitOrder = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      if (token) {
        for (const item of cartItems) {
          for (let i = 0; i < item.quantity; i++) {
            await apiFetch(`/products/${item.product_id}/buy`, {
              method: "POST",
            }).catch(() => {});
          }
        }
      }

      createOrder({ phone, email });
      router.push("/orders");
    } catch {
      createOrder({ phone, email });
      router.push("/orders");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="cart">
      <div className="container">
        <div className="cart_wrapper">
          <div className="cart_block">
            <div className="cart_text">
              <div className="cart_title">Продолжить покупки</div>
            </div>
            <div className="cart_descr">
              <div className="cart_subtitle">Корзина</div>
              <div className="cart_sub">
                В вашей корзине находится <span>{totalCount}</span> вида товара
              </div>
            </div>
            <div className="cart_items">
              {cartItems.map((item) => (
                <div key={item.id} className="cart_item">
                  <div className="cart_img">
                    <img src={item.product.img} alt={item.product.name} />
                  </div>
                  <div className="cart_item_info">
                    <div className="cart_item_title">{item.product.name}</div>
                    <div className="cart_item_subtitle">
                      {item.product.color}
                    </div>
                  </div>
                  <div className="cart_item_count">
                    <span>{item.quantity}</span>
                    <div
                      className="cart_item_counters"
                      onClick={() => decreaseTotals(item)}
                    >
                      <FontAwesomeIcon icon={faAngleLeft} />
                    </div>
                    <div
                      className="cart_item_counters"
                      onClick={() => increaseTotals(item)}
                    >
                      <FontAwesomeIcon icon={faAngleRight} />
                    </div>
                  </div>
                  <div className="cart_item_price">
                    {parseFloat(item.product.price) * item.quantity}тг
                  </div>
                  <div
                    className="cart_item_delete"
                    onClick={() => deleteCartItem(item.id)}
                  >
                    <FontAwesomeIcon icon={faTrashCan} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {totalCount > 0 && !user && (
            <div className="cart_info">
              <div className="cart_card">
                <div className="cart_card_title">Оформление заказа</div>
                <div className="cart_card_title cart_card_title_text">
                  Чтобы оформить заказ, необходимо войти в аккаунт
                </div>
                <div className="cart_check">
                  <div className="cart_check_text">
                    Общая сумма <span>{totalPrice}тг</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {totalCount > 0 && user && (
            <form className="cart_info" onSubmit={submitOrder}>
              <div className="cart_card">
                <div className="cart_card_title">Контактные данные</div>
                <div className="cart_card_title cart_card_title_text">
                  Наш менеджер свяжется с вами в течение часа!
                </div>
                <div className="cart_pay">
                  <div className="cart_pay_item">
                    <div className="cart_pay_title">Телефон</div>
                    <input
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      placeholder="+7 (XXX) XXX-XX-XX"
                      type="tel"
                    />
                  </div>
                  <div className="cart_pay_item">
                    <div className="cart_pay_title">Email</div>
                    <input
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      placeholder="example@email.com"
                      type="email"
                    />
                  </div>
                </div>

                <div className="cart_check">
                  <div className="cart_check_text">
                    Общая сумма <span>{totalPrice}тг</span>
                  </div>
                  <div className="cart_check_btn">
                    <button type="submit" disabled={submitting}>
                      <span>{totalPrice}тг</span>
                      <span>
                        {submitting ? "Отправляем..." : "Отправить заказ"}{" "}
                        <FontAwesomeIcon icon={faArrowRight} />
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
