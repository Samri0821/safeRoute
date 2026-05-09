import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { authApi } from "../services/api";

const AuthContext = createContext(null);

const STORAGE_KEY = "saferoute_auth_v1";

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw);
      setToken(parsed.token || null);
      setUser(parsed.user || null);
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  useEffect(() => {
    if (!token || !user) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ token, user }));
  }, [token, user]);

  const value = useMemo(
    () => ({
      token,
      user,
      async login(email, password) {
        const { token: t, user: u } = await authApi.login({ email, password });
        setToken(t);
        setUser(u);
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ token: t, user: u }));
        return u;
      },
      async register(payload) {
        const { token: t, user: u } = await authApi.register(payload);
        setToken(t);
        setUser(u);
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ token: t, user: u }));
        return u;
      },
      logout() {
        setToken(null);
        setUser(null);
        localStorage.removeItem(STORAGE_KEY);
      },
    }),
    [token, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

