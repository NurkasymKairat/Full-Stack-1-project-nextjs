"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import CartIcon from "./CartIcon";
import Modal from "./Modal";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import { useAuth } from "@/app/lib/AuthContext";
import "@/app/lib/fontawesome";

export default function Navbar() {
  const { user, logout } = useAuth();
  const [burgerOpen, setBurgerOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [modalType, setModalType] = useState(null);

  const closeBurger = () => setBurgerOpen(false);

  return (
    <header className="header">
      <div className="container">
        <div className="header_wrapper">
          <div className="header_loga">
            <Link href="/">
              <Image
                src="/icons/logo.svg"
                alt="Гаджетариум"
                width={207}
                height={35}
              />
            </Link>
          </div>
          <div
            className={`header_nav${burgerOpen ? " header_nav_active" : ""}`}
          >
            <nav className="nav">
              <Link href="/phones" onClick={closeBurger}>
                Телефоны
              </Link>
              <Link href="/ipades" onClick={closeBurger}>
                Планшеты
              </Link>
              <Link href="/watches" onClick={closeBurger}>
                Часы
              </Link>
              <Link href="/drones" onClick={closeBurger}>
                Дроны
              </Link>
              {burgerOpen && (
                <>
                  <a onClick={() => setDialogOpen(true)}>Заказать звонок</a>
                  <Link href="/cart" onClick={closeBurger}>
                    Корзина
                  </Link>
                </>
              )}
            </nav>
          </div>
          <div className="header_tel">
            {user ? (
              <>
                <span style={{ marginRight: "10px" }}>{user.username}</span>
                <a
                  onClick={() => { logout(); setModalType(null); }}
                  style={{ cursor: "pointer", textDecoration: "underline" }}
                >
                  Выйти
                </a>
              </>
            ) : (
              <a onClick={() => setModalType("login")} style={{ cursor: "pointer" }}>
                Войти
              </a>
            )}
          </div>

          <CartIcon />

          <div
            onClick={() => setBurgerOpen(!burgerOpen)}
            className={`burger${burgerOpen ? " burger_active" : ""}`}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>

        {dialogOpen && (
          <main className="modal">
            <div
              style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100vw",
                height: "100vh",
                background: "rgba(0,0,0,0.5)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                zIndex: 999,
              }}
              onClick={() => setDialogOpen(false)}
            >
              <div
                className="modal__content"
                onClick={(e) => e.stopPropagation()}
              >
                <form action="#">
                  <div
                    className="modal__close"
                    onClick={() => setDialogOpen(false)}
                  >
                    &times;
                  </div>
                  <div className="modal__title">
                    Мы свяжемся с вами как можно быстрее!
                  </div>
                  <input
                    required
                    placeholder="Ваше имя"
                    name="name"
                    type="text"
                    className="modal__input"
                  />
                  <input
                    required
                    placeholder="Ваш номер телефона"
                    name="phone"
                    type="tel"
                    className="modal__input"
                  />
                  <button className="modal_btn" type="button">
                    Перезвоните мне
                  </button>
                </form>
              </div>
            </div>
          </main>
        )}

        <Modal
          isOpen={modalType === "login"}
          onClose={() => setModalType(null)}
        >
          <LoginForm
            onSwitchToRegister={() => setModalType("register")}
            onSuccess={() => setModalType("login-success")}
          />
        </Modal>

        <Modal
          isOpen={modalType === "register"}
          onClose={() => setModalType(null)}
        >
          <RegisterForm
            onSwitchToLogin={() => setModalType("login")}
            onSuccess={() => setModalType("register-success")}
          />
        </Modal>

        <Modal
          isOpen={modalType === "login-success"}
          onClose={() => setModalType(null)}
        >
          <div className="form">
            <div className="form_title">
              <span className="title-success">
                Авторизация прошла успешно!
              </span>
            </div>
          </div>
        </Modal>

        <Modal
          isOpen={modalType === "register-success"}
          onClose={() => setModalType(null)}
        >
          <div className="form">
            <div className="form_title">
              <span className="title-success">
                Регистрация прошла успешно!
              </span>
            </div>
          </div>
        </Modal>
      </div>
    </header>
  );
}
