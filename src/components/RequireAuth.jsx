import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthProvider";

/**
 * RequireAuth: componente wrapper para rotas privadas (React Router v6).
 * - Se não estiver autenticado, redireciona para /login e preserva destino.
 */
export default function RequireAuth({ children }) {
  const auth = useAuth();
  const location = useLocation();

  if (!auth.isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}