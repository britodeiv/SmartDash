import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { fetchJSON } from "../api";

/**
 * Tabela com filtro e ordenação que agora consome a API fake (/users).
 * - query: string de busca (vinda do Topbar via Outlet context or prop)
 */
export default function DataTable({ query = "" }) {
  const [data, setData] = useState([]);
  const [sort, setSort] = useState({ key: "id", dir: "asc" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      try {
        const users = await fetchJSON("users");
        if (mounted) setData(users);
      } catch (e) {
        // fallback: manter array vazio
        if (mounted) setData([]);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => (mounted = false);
  }, []);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    let arr = data.filter(
      (r) =>
        r.user.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q) ||
        r.role.toLowerCase().includes(q)
    );

    arr = arr.sort((a, b) => {
      const vA = a[sort.key];
      const vB = b[sort.key];
      if (vA < vB) return sort.dir === "asc" ? -1 : 1;
      if (vA > vB) return sort.dir === "asc" ? 1 : -1;
      return 0;
    });

    return arr;
  }, [query, sort, data]);

  function toggleSort(key) {
    setSort((s) => (s.key === key ? { key, dir: s.dir === "asc" ? "desc" : "asc" } : { key, dir: "asc" }));
  }

  if (loading) return <div className="text-sm text-muted">Carregando usuários...</div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <div>
          <h4 className="font-semibold">Usuários</h4>
          <p className="text-xs text-muted">Últimas atividades</p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="table-header">
            <tr>
              <th className="p-2 cursor-pointer" onClick={() => toggleSort("user")}>Usuário</th>
              <th className="p-2 hidden sm:table-cell">Email</th>
              <th className="p-2" onClick={() => toggleSort("role")}>Cargo</th>
              <th className="p-2">Último Acesso</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((r) => (
              <motion.tr key={r.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }} className="border-b border-white/4">
                <td className="p-2 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-neonBlue to-neonPurple flex items-center justify-center text-black text-xs">
                      {r.user.split(" ").map((n) => n[0]).slice(0,2).join("")}
                    </div>
                    <div>
                      <div className="font-medium">{r.user}</div>
                      <div className="text-xs text-muted hidden sm:block">{r.email}</div>
                    </div>
                  </div>
                </td>

                <td className="p-2 hidden sm:table-cell">{r.email}</td>
                <td className="p-2">{r.role}</td>
                <td className="p-2 text-sm text-muted">{r.last}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-3 text-xs text-muted">Mostrando {filtered.length} resultados</div>
    </div>
  );
}