import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthProvider";

/**
 * Página de registro simples:
 * - usa useAuth.register para criar conta (via API fake)
 */
export default function Register() {
  const auth = useAuth();
  const navigate = useNavigate();

  const [user, setUser] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("User");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await auth.register({ user, email, password, role });
      navigate("/", { replace: true });
    } catch (err) {
      setError(err.message || "Erro ao registrar");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md glass p-6 rounded-lg">
        <h2 className="text-2xl font-semibold neon mb-2">Criar Conta</h2>
        <p className="text-sm text-muted mb-4">Registre uma nova conta para acessar o SmartDash</p>

        {error && <div className="text-sm text-red-400 mb-3">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-xs text-muted mb-1">Nome</label>
            <input value={user} onChange={(e) => setUser(e.target.value)} required className="w-full p-2 rounded-md bg-transparent border border-white/6" />
          </div>

          <div>
            <label className="block text-xs text-muted mb-1">Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full p-2 rounded-md bg-transparent border border-white/6" />
          </div>

          <div>
            <label className="block text-xs text-muted mb-1">Senha</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full p-2 rounded-md bg-transparent border border-white/6" />
          </div>

          <div>
            <label className="block text-xs text-muted mb-1">Cargo (opcional)</label>
            <input value={role} onChange={(e) => setRole(e.target.value)} className="w-full p-2 rounded-md bg-transparent border border-white/6" />
          </div>

          <div className="flex items-center justify-between">
            <button type="submit" disabled={loading} className="px-4 py-2 rounded-md bg-gradient-to-br from-neonBlue to-neonPurple text-black font-medium">
              {loading ? "Criando..." : "Criar conta"}
            </button>
            <Link to="/login" className="text-sm text-muted hover:underline">Já tenho conta</Link>
          </div>
        </form>
      </div>
    </div>
  );
}