"use client";

import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { apiFetch } from "./api";

const AuthContext = createContext(null);

const TOKEN_KEY = "gadgetarium_token";
const USER_KEY = "gadgetarium_user";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedToken = localStorage.getItem(TOKEN_KEY);
    const savedUser = localStorage.getItem(USER_KEY);

    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const saveAuth = (newToken, newUser) => {
    setToken(newToken);
    setUser(newUser);
    localStorage.setItem(TOKEN_KEY, newToken);
    localStorage.setItem(USER_KEY, JSON.stringify(newUser));
  };

  const login = useCallback(async (email, password) => {
    const data = await apiFetch("/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    saveAuth(data.token, data.user);
    return data;
  }, []);

  const register = useCallback(async (username, email, password) => {
    await apiFetch("/register", {
      method: "POST",
      body: JSON.stringify({ username, email, password }),
    });

    const loginData = await apiFetch("/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    saveAuth(loginData.token, loginData.user);
    return loginData;
  }, []);

  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }, []);

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
