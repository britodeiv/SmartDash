import React from "react";
import { MagnifyingGlassIcon, SunIcon, MoonIcon } from "@heroicons/react/24/solid";
import { useAuth } from "../context/AuthProvider";
import { useNavigate } from "react-router-dom";

/**
 * Topbar com controle de tema, busca, user info, logout e "Excluir sessão".
 * - setDarkMode: alterna modo
 * - query/setQuery: busca usada na DataTable
 *
 * Agora: oferece botão "Excluir minha sessão" que chama o endpoint /auth/logout
 * e um botão "Logout" que apenas remove localmente (sem chamar o servidor).
 */
export default function Topbar({ collapsed, onToggle, darkMode, setDarkMode, query, setQuery }) {
  const auth = useAuth();
  const navigate = useNavigate();

  async function handleLogoutServer() {
    try {
      await auth.logoutServer();
      navigate("/login", { replace: true });
    } catch (e) {
      // mesmo em erro, limpar local e redirecionar
      auth.logout();
      navigate("/login", { replace: true });
    }
  }

  function handleLogoutLocal() {
    auth.logout();
    navigate("/login", { replace: true });
  }

  return (
    <header className="flex items-center justify-between p-4 border-b border-white/6 glass">
      <div className="flex items-center gap-4">
        <button onClick={onToggle} className="p-2 rounded-md hover:bg-white/3 transition" aria-label="Toggle sidebar">
          <svg className="w-6 h-6 text-neonPurple" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" /></svg>
        </button>

        <div className="relative hidden sm:flex items-center">
          <span className="absolute left-3 text-muted"><MagnifyingGlassIcon className="w-4 h-4 text-muted" /></span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Procurar..."
            className="pl-9 pr-3 py-2 rounded-md bg-transparent border border-white/4 text-sm w-64 focus:outline-none focus:ring-1 focus:ring-neonBlue/30"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={() => setDarkMode((d) => !d)}
          className="p-2 rounded-md hover:bg-white/3 transition"
          aria-label="Toggle theme"
          title={darkMode ? "Modo escuro" : "Modo claro"}
        >
          {darkMode ? <MoonIcon className="w-5 h-5 text-neonBlue" /> : <SunIcon className="w-5 h-5 text-neonPink" />}
        </button>

        {auth.isAuthenticated ? (
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-gradient-to-r from-indigo-900/30 to-slate-900/20 p-2 rounded-full">
              <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(auth.user?.user || "U")}&background=8A2BE2&color=000`} alt="avatar" className="w-8 h-8 rounded-full border border-white/6" />
              <div className="hidden sm:block text-right">
                <div className="text-sm font-medium">{auth.user?.user || "User"}</div>
                <div className="text-xs text-muted">{auth.user?.role || "Operador"}</div>
              </div>
            </div>

            {/* Logout local (fast) */}
            <button onClick={handleLogoutLocal} className="text-xs px-3 py-1 rounded-md bg-white/5 hover:bg-white/8 transition">Logout</button>

            {/* Excluir sessão (chama /auth/logout no servidor) */}
            <button onClick={handleLogoutServer} className="text-xs px-3 py-1 rounded-md bg-red-600/80 hover:bg-red-600/95 text-white transition">Excluir sessão</button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <a href="/login" className="text-sm text-muted hover:text-white">Login</a>
            <a href="/register" className="text-sm text-muted hover:text-white">Registrar</a>
          </div>
        )}
      </div>
    </header>
  );
}