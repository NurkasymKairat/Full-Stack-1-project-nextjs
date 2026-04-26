"use client";

import { useState } from "react";
import { useAuth } from "@/app/lib/AuthContext";

export default function LoginForm({ onSwitchToRegister, onSuccess }) {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!email) newErrors.email = ["Почта обязательна"];
    if (!password) newErrors.password = ["Пароль обязателен"];
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    setErrors({});

    try {
      await login(email, password);
      onSuccess();
    } catch (err) {
      if (err.status === 401) {
        setErrors({ email: ["Неверный email или пароль"] });
      } else {
        setErrors({ email: [err.message || "Ошибка авторизации"] });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form">
      <div className="form_title">Войти</div>
      <form onSubmit={handleLogin} className="form_wrapper">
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
            <span>{loading ? "Входим..." : "Войти"}</span>
          </button>
        </div>
        <div>
          <a className="not-register" onClick={onSwitchToRegister}>
            Не зарегистрированы?
          </a>
        </div>
      </form>
    </div>
  );
}
