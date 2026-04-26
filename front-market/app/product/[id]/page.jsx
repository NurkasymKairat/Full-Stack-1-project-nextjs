"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngleLeft,
  faAngleRight,
  faStar,
  faStarHalfStroke,
} from "@fortawesome/free-solid-svg-icons";
import { faStar as faStarEmpty } from "@fortawesome/free-regular-svg-icons";
import CatalogApp from "@/app/components/CatalogApp";
import Loader from "@/app/components/Loader";
import { useCart } from "@/app/lib/CartContext";
import { useProducts } from "@/app/lib/ProductsContext";
import { useAuth } from "@/app/lib/AuthContext";
import { apiFetch } from "@/app/lib/api";
import "@/app/lib/fontawesome";

function StarRating({ rating }) {
  const stars = [];
  const r = Number(rating) || 0;
  for (let i = 1; i <= 5; i++) {
    if (r >= i) {
      stars.push(<FontAwesomeIcon key={i} icon={faStar} className="star-filled" />);
    } else if (r >= i - 0.5) {
      stars.push(<FontAwesomeIcon key={i} icon={faStarHalfStroke} className="star-filled" />);
    } else {
      stars.push(<FontAwesomeIcon key={i} icon={faStarEmpty} className="star-empty" />);
    }
  }
  return <>{stars}</>;
}

function StarSelect({ value, onChange }) {
  return (
    <div className="star-select">
      {[1, 2, 3, 4, 5].map((star) => (
        <FontAwesomeIcon
          key={star}
          icon={star <= value ? faStar : faStarEmpty}
          className={star <= value ? "star-filled" : "star-empty"}
          onClick={() => onChange(star)}
          style={{ cursor: "pointer", fontSize: "1.3rem" }}
        />
      ))}
    </div>
  );
}

export default function ProductPage() {
  const params = useParams();
  const id = parseInt(params.id);
  const { addToCart, removeFromCart, isInCart } = useCart();
  const { products, loading } = useProducts();
  const { user, token } = useAuth();

  const [quantity, setQuantity] = useState(1);
  const [comments, setComments] = useState([]);
  const [avgRating, setAvgRating] = useState(0);
  const [commentText, setCommentText] = useState("");
  const [commentRating, setCommentRating] = useState(5);
  const [commentSubmitting, setCommentSubmitting] = useState(false);
  const [commentError, setCommentError] = useState("");

  const product = products.find((item) => item.id === id);
  const relatedProducts = products.filter((item) => item.id === id);
  const inCart = isInCart(id);

  useEffect(() => {
    if (!product) return;
    setComments(product.comments || []);
    setAvgRating(product.averageRating || 0);
  }, [product]);

  const fetchProduct = async () => {
    try {
      const data = await apiFetch(`/products/${id}`);
      setComments(data.comments || []);
      setAvgRating(data.averageRating || 0);
    } catch {}
  };

  const submitComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) {
      setCommentError("Введите комментарий");
      return;
    }

    setCommentSubmitting(true);
    setCommentError("");

    try {
      const data = await apiFetch(`/products/${id}/comments`, {
        method: "POST",
        body: JSON.stringify({
          comment: commentText,
          rating: commentRating,
        }),
      });
      setComments(data.product.comments);
      setAvgRating(data.product.averageRating);
      setCommentText("");
      setCommentRating(5);
    } catch (err) {
      setCommentError(err.message || "Ошибка отправки");
    } finally {
      setCommentSubmitting(false);
    }
  };

  const limitValue = (e) => {
    let value = parseInt(e.target.value);
    if (value > 5) value = 5;
    if (value < 1 || isNaN(value)) value = 1;
    setQuantity(value);
  };

  const increaseTotal = () => {
    if (quantity < 5) setQuantity(quantity + 1);
  };

  const decreaseTotal = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity);
      setQuantity(1);
    }
  };

  const handleRemoveFromCart = () => {
    removeFromCart(id);
  };

  return (
    <section className="product">
      {loading && <Loader />}
      <div className="container">
        <div className="product_wrapper">
          <CatalogApp product={relatedProducts} links={false}>
            <Link href="/" style={{ textDecoration: "none" }}>
              Назад
            </Link>
          </CatalogApp>

          {product && (
            <div className="product_card">
              <div className="product_title">{product.name}</div>
              <div className="product_img">
                <img src={product.img} alt={product.name} />
              </div>

              <div className="product_avg-rating">
                <StarRating rating={avgRating} />
                <span className="product_avg-text">
                  {avgRating > 0 ? avgRating : "—"} ({comments.length} отзывов)
                </span>
              </div>

              <div className="product_info">
                <div className="product_price">{product.price} тг</div>
                <button onClick={decreaseTotal}>
                  <FontAwesomeIcon icon={faAngleLeft} />
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={limitValue}
                />
                <button onClick={increaseTotal}>
                  <FontAwesomeIcon icon={faAngleRight} />
                </button>
              </div>

              <div className="product_descr">Бесплатная доставка в Алмату</div>

              {!inCart ? (
                <button className="product_cart" onClick={handleAddToCart}>
                  Добавить в корзину
                </button>
              ) : (
                <button className="product_cart" onClick={handleRemoveFromCart}>
                  Удалить из корзины
                </button>
              )}
            </div>
          )}
        </div>

        {product && (
          <div className="comments-section">
            <h3>Отзывы ({comments.length})</h3>

            {token && user ? (
              <form className="comment-form" onSubmit={submitComment}>
                <div className="comment-form-rating">
                  <span>Ваша оценка:</span>
                  <StarSelect value={commentRating} onChange={setCommentRating} />
                </div>
                <textarea
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Напишите ваш отзыв..."
                  rows={3}
                />
                {commentError && <div className="comment-error">{commentError}</div>}
                <button type="submit" disabled={commentSubmitting}>
                  {commentSubmitting ? "Отправляем..." : "Оставить отзыв"}
                </button>
              </form>
            ) : (
              <div className="comment-login-hint">
                Войдите в аккаунт, чтобы оставить отзыв
              </div>
            )}

            <div className="comments-list">
              {comments.length === 0 ? (
                <div className="no-comments">Пока нет отзывов</div>
              ) : (
                comments.map((c) => (
                  <div key={c.id} className="comment-item">
                    <div className="comment-header">
                      <span className="comment-author">{c.username}</span>
                      <span className="comment-date">
                        {new Date(c.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="comment-stars">
                      <StarRating rating={c.rating} />
                    </div>
                    <div className="comment-text">{c.comment}</div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
