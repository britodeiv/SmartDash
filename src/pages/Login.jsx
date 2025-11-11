import React, { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useAuth } from "../context/AuthProvider";

/**
 * Página de Login simples:
 * - usa useAuth.login para autenticar
 * - redireciona para `from` ao sucesso
 */
export default function Login() {
  const auth = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await auth.login(email, password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || "Erro ao autenticar");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md glass p-6 rounded-lg">
        <h2 className="text-2xl font-semibold neon mb-2">Entrar</h2>
        <p className="text-sm text-muted mb-4">Use suas credenciais para acessar o SmartDash</p>

        {error && <div className="text-sm text-red-400 mb-3">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-xs text-muted mb-1">Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full p-2 rounded-md bg-transparent border border-white/6" />
          </div>

          <div>
            <label className="block text-xs text-muted mb-1">Senha</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full p-2 rounded-md bg-transparent border border-white/6" />
          </div>

          <div className="flex items-center justify-between">
            <button type="submit" disabled={loading} className="px-4 py-2 rounded-md bg-gradient-to-br from-neonBlue to-neonPurple text-black font-medium">
              {loading ? "Entrando..." : "Entrar"}
            </button>
            <Link to="/register" className="text-sm text-muted hover:underline">Criar conta</Link>
          </div>
        </form>
      </div>
    </div>
  );
}