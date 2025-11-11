import React, { createContext, useContext, useEffect, useState } from "react";
import * as api from "../api";

/**
 * AuthProvider:
 * - fornece auth state (user, token, isAuthenticated)
 * - funções: login, register, logout (local), logoutServer (server-side)
 * - persistência via localStorage (api.login/register já salvam token/user)
 */

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem("smartdash:user");
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  });
  const [token, setToken] = useState(() => {
    try {
      return localStorage.getItem("smartdash:token") || null;
    } catch (e) {
      return null;
    }
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // keep local state in sync with localStorage changes from other tabs
    function handleStorage(e) {
      if (e.key === "smartdash:token") setToken(e.newValue);
      if (e.key === "smartdash:user") setUser(e.newValue ? JSON.parse(e.newValue) : null);
    }
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const data = await api.login(email, password);
      setUser(data.user);
      setToken(data.token);
      setLoading(false);
      return data;
    } catch (err) {
      setLoading(false);
      throw err;
    }
  };

  const register = async ({ user, email, password, role }) => {
    setLoading(true);
    try {
      const data = await api.register({ user, email, password, role });
      setUser(data.user);
      setToken(data.token);
      setLoading(false);
      return data;
    } catch (err) {
      setLoading(false);
      throw err;
    }
  };

  // Local logout (frontend only)
  const logout = () => {
    api.logoutLocal();
    setUser(null);
    setToken(null);
  };

  // Server-side logout: call API to remove session, then clear local
  const logoutServer = async () => {
    try {
      await api.authLogout();
    } catch (e) {
      // ignore network/server errors, still clear local session
      console.warn("logoutServer error:", e.message || e);
    } finally {
      api.logoutLocal();
      setUser(null);
      setToken(null);
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, logoutServer, isAuthenticated: !!token }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}