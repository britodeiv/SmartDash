import React, { useEffect, useState } from "react";
import StatCard from "../components/StatCard";
import ChartArea from "../components/ChartArea";
import DataTable from "../components/DataTable";
import { fetchJSON } from "../api";
import { useOutletContext } from "react-router-dom";

/**
 * Página Dashboard - agrega cards, charts e tabela
 */
export default function Dashboard() {
  const [stats, setStats] = useState([
    { id: 1, title: "Usuários", value: "—", delta: "" },
    { id: 2, title: "Vendas", value: "—", delta: "" },
    { id: 3, title: "Visitas", value: "—", delta: "" },
    { id: 4, title: "Faturamento", value: "—", delta: "" }
  ]);

  const { query } = useOutletContext() || { query: "" };

  useEffect(() => {
    async function load() {
      try {
        const s = await fetchJSON("stats");
        setStats([
          { id: 1, title: "Usuários", value: `${(s.users / 1000).toFixed(1)}k`, delta: "+4.2%" },
          { id: 2, title: "Vendas", value: `${s.sales}`, delta: "+1.8%" },
          { id: 3, title: "Visitas", value: `${(s.visits / 1000).toFixed(1)}k`, delta: "+9.4%" },
          { id: 4, title: "Faturamento", value: `R$ ${(s.revenue / 1000).toFixed(1)}k`, delta: "+6.9%" }
        ]);
      } catch (e) {
        // fallback: valores estáticos já definidos
      }
    }
    load();
  }, []);

  return (
    <section className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <StatCard key={s.id} {...s} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass p-4 rounded-lg shadow-neon-glow">
          <ChartArea />
        </div>

        <div className="glass p-4 rounded-lg overflow-hidden">
          <h3 className="text-sm text-muted uppercase tracking-wider mb-3">Atividades Recentes</h3>
          <DataTable query={query} />
        </div>
      </div>
    </section>
  );
}