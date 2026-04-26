"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/app/lib/AuthContext";
import { apiFetch } from "@/app/lib/api";
import { UploadButton } from "@/app/lib/uploadthing";

const categories = [
  { value: "phones", label: "Телефоны" },
  { value: "ipads", label: "Планшеты" },
  { value: "watches", label: "Часы" },
  { value: "drones", label: "Дроны" },
];

export default function AdminPage() {
  const { user, token } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [editingId, setEditingId] = useState(null);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("phones");
  const [color, setColor] = useState("");
  const [imgUrl, setImgUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const fetchProducts = () => {
    apiFetch("/products")
      .then((data) => setProducts(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setName("");
    setPrice("");
    setDescription("");
    setCategory("phones");
    setColor("");
    setImgUrl("");
    setMessage("");
  };

  const startEdit = (product) => {
    setEditingId(product.id);
    setName(product.name || "");
    setPrice(String(product.price) || "");
    setDescription(product.description || "");
    setCategory(product.category || "phones");
    setColor(product.color || "");
    setImgUrl(product.img || product.image || "");
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) {
      setMessage("Войдите в аккаунт");
      return;
    }
    if (!name || !price) {
      setMessage("Название и цена обязательны");
      return;
    }
    if (!imgUrl && !editingId) {
      setMessage("Загрузите изображение товара");
      return;
    }

    setSubmitting(true);
    setMessage("");

    const payload = {
      name,
      description,
      price,
      img: imgUrl,
      category,
      color,
      quantity: 10,
    };

    try {
      if (editingId) {
        await apiFetch(`/products/${editingId}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
        setMessage("Товар обновлён!");
      } else {
        await apiFetch("/products", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        setMessage("Товар добавлен!");
      }

      resetForm();
      fetchProducts();
    } catch (err) {
      setMessage(err.message || "Ошибка");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (productId) => {
    if (!token) return;
    try {
      await apiFetch(`/products/${productId}`, { method: "DELETE" });
      if (editingId === productId) resetForm();
      fetchProducts();
    } catch (err) {
      setMessage(err.message || "Ошибка при удалении");
    }
  };

  if (!user) {
    return (
      <section className="admin">
        <div className="container">
          <div className="admin-header">
            <h1>Панель администратора</h1>
            <p>Войдите в аккаунт для доступа</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="admin">
      <div className="container">
        <div className="admin-header">
          <h1>Панель администратора</h1>
          <p>Добро пожаловать, {user.username}</p>
        </div>

        <div className="admin-grid">
          <div className="admin-form-card">
            <h2>{editingId ? "Редактировать товар" : "Добавить товар"}</h2>
            <form onSubmit={handleSubmit} className="admin-form">
              <div className="admin-field">
                <label>Название *</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="iPhone 15 Pro"
                />
              </div>

              <div className="admin-field">
                <label>Цена (тг) *</label>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="550000"
                />
              </div>

              <div className="admin-field">
                <label>Описание</label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Флагманский смартфон"
                />
              </div>

              <div className="admin-field">
                <label>Категория</label>
                <select value={category} onChange={(e) => setCategory(e.target.value)}>
                  {categories.map((c) => (
                    <option key={c.value} value={c.value}>{c.label}</option>
                  ))}
                </select>
              </div>

              <div className="admin-field">
                <label>Цвет</label>
                <input
                  type="text"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  placeholder="Чёрный"
                />
              </div>

              <div className="admin-field">
                <label>Изображение {editingId ? "" : "*"}</label>
                {imgUrl ? (
                  <div className="admin-preview">
                    <img src={imgUrl} alt="preview" />
                    <button type="button" onClick={() => setImgUrl("")}>
                      Удалить фото
                    </button>
                  </div>
                ) : (
                  <UploadButton
                    endpoint="imageUploader"
                    onClientUploadComplete={(res) => {
                      if (res && res[0]) {
                        setImgUrl(res[0].ufsUrl || res[0].url);
                      }
                    }}
                    onUploadError={(err) => {
                      setMessage(`Ошибка загрузки: ${err.message}`);
                    }}
                  />
                )}
              </div>

              {message && <div className="admin-message">{message}</div>}

              <div className="admin-form-actions">
                <button type="submit" className="admin-submit" disabled={submitting}>
                  {submitting
                    ? (editingId ? "Обновляем..." : "Добавляем...")
                    : (editingId ? "Сохранить изменения" : "Добавить товар")}
                </button>
                {editingId && (
                  <button type="button" className="admin-cancel" onClick={resetForm}>
                    Отмена
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="admin-products-card">
            <h2>Товары ({products.length})</h2>
            {loading ? (
              <p>Загрузка...</p>
            ) : (
              <div className="admin-products-list">
                {products.map((p) => (
                  <div
                    key={p.id}
                    className={`admin-product-item${editingId === p.id ? " admin-product-editing" : ""}`}
                  >
                    <div className="admin-product-img">
                      <img src={p.img || p.image || ""} alt={p.name} />
                    </div>
                    <div className="admin-product-info">
                      <div className="admin-product-name">{p.name}</div>
                      <div className="admin-product-price">{p.price} тг</div>
                      <div className="admin-product-cat">{p.category}</div>
                    </div>
                    <div className="admin-product-actions">
                      <button
                        className="admin-product-edit"
                        onClick={() => startEdit(p)}
                        title="Редактировать"
                      >
                        ✎
                      </button>
                      {p.sellerId === user.id && (
                        <button
                          className="admin-product-delete"
                          onClick={() => handleDelete(p.id)}
                          title="Удалить"
                        >
                          ✕
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
