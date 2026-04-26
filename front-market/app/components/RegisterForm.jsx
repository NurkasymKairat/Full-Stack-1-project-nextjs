"use client";

import { useState } from "react";
import { useAuth } from "@/app/lib/AuthContext";

export default function RegisterForm({ onSwitchToLogin, onSuccess }) {
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!name) newErrors.name = ["Имя обязательно"];
    if (!email) newErrors.email = ["Почта обязательна"];
    if (!password) newErrors.password = ["Пароль обязателен"];
    if (password && password.length < 6)
      newErrors.password = ["Пароль должен быть минимум 6 символов"];
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    setErrors({});

    try {
      await register(name, email, password);
      onSuccess();
    } catch (err) {
      if (err.status === 409) {
        setErrors({ email: ["Пользователь с таким email уже существует"] });
      } else {
        setErrors({ email: [err.message || "Ошибка регистрации"] });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form">
      <div className="form_title">Регистрация</div>
      <form onSubmit={handleRegister} className="form_wrapper">
        <div className="form-group">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Имя"
            type="text"
          />
          {errors.name && <div className="error">{errors.name[0]}</div>}
        </div>
        <div className="form-group">
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Введите почту"
            type="email"
          />
          {errors.email && <div className="error">{errors.email[0]}</div>}
        </div>
        <div className="form-group">
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Пароль"
            type="password"
          />
          {errors.password && (
            <div className="error">{errors.password[0]}</div>
          )}
        </div>
        <div className="form-group">
          <button type="submit" disabled={loading}>
            <span>{loading ? "Регистрируем..." : "Зарегистрироваться"}</span>
          </button>
        </div>
        <div>
          <a className="not-register" onClick={onSwitchToLogin}>
            Уже зарегистрированы?
          </a>
        </div>
      </form>
    </div>
  );
}
