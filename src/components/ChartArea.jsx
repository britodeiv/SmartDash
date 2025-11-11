import React, { useEffect, useState } from "react";
import { Line, Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";
import { fetchJSON } from "../api";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Tooltip, Legend);

/**
 * Substitui Recharts por Chart.js (react-chartjs-2).
 * - Carrega dados da API fake (db.json via json-server)
 * - Exibe: Line (visits), Bar (sales_by_day) e Doughnut (sales_by_channel)
 */
export default function ChartArea() {
  const [visits, setVisits] = useState([]);
  const [salesByDay, setSalesByDay] = useState([]);
  const [salesChannels, setSalesChannels] = useState([]);

  useEffect(() => {
    async function load() {
      try {
        const v = await fetchJSON("visits");
        const sbd = await fetchJSON("sales_by_day");
        const sbc = await fetchJSON("sales_by_channel");
        setVisits(v);
        setSalesByDay(sbd);
        setSalesChannels(sbc);
      } catch (e) {
        // fallback: valores estáticos (caso API offline)
        setVisits([
          { day: "Seg", visits: 400 },
          { day: "Ter", visits: 600 },
          { day: "Qua", visits: 750 },
          { day: "Qui", visits: 900 },
          { day: "Sex", visits: 1200 },
          { day: "Sáb", visits: 900 },
          { day: "Dom", visits: 700 }
        ]);
        setSalesByDay([
          { day: "Seg", sales: 30 },
          { day: "Ter", sales: 45 },
          { day: "Qua", sales: 60 },
          { day: "Qui", sales: 80 },
          { day: "Sex", sales: 120 },
          { day: "Sáb", sales: 90 },
          { day: "Dom", sales: 70 }
        ]);
        setSalesChannels([
          { channel: "Online", value: 1200 },
          { channel: "Loja", value: 650 },
          { channel: "Parceiros", value: 250 }
        ]);
      }
    }
    load();
  }, []);

  const lineData = {
    labels: visits.map((d) => d.day),
    datasets: [
      {
        label: "Visitas",
        data: visits.map((d) => d.visits),
        borderColor: "#00E5FF",
        backgroundColor: "rgba(0,229,255,0.12)",
        fill: true,
        tension: 0.3,
        pointRadius: 3
      }
    ]
  };

  const barData = {
    labels: salesByDay.map((d) => d.day),
    datasets: [
      {
        label: "Vendas",
        data: salesByDay.map((d) => d.sales),
        backgroundColor: "#8A2BE2"
      }
    ]
  };

  const doughnutData = {
    labels: salesChannels.map((d) => d.channel),
    datasets: [
      {
        data: salesChannels.map((d) => d.value),
        backgroundColor: ["#00E5FF", "#8A2BE2", "#FF4EC3"]
      }
    ]
  };

  const commonOptions = {
    plugins: {
      legend: { labels: { color: "#9aa4b2" } },
      tooltip: { backgroundColor: "#081018", titleColor: "#00E5FF", bodyColor: "#fff" }
    },
    scales: {
      x: { ticks: { color: "#8b93a6" } },
      y: { ticks: { color: "#8b93a6" } }
    },
    maintainAspectRatio: false
  };

  return (
    <div className="w-full space-y-4">
      <div className="flex items-center justify-between mb-1">
        <div>
          <h3 className="text-lg font-semibold neon">Tráfego & Vendas</h3>
          <p className="text-sm text-muted">Visualização em múltiplos gráficos</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-gradient-to-br from-indigo-900/10 to-slate-900/6 p-4 rounded-md glass h-64">
          <Line data={lineData} options={commonOptions} />
        </div>

        <div className="space-y-4">
          <div className="glass p-3 rounded-md h-28">
            <Bar data={barData} options={{ ...commonOptions, scales: { x: { ticks: { color: "#8b93a6" } }, y: { ticks: { color: "#8b93a6" } } }, plugins: { legend: { display: false } } }} />
          </div>

          <div className="glass p-3 rounded-md h-36">
            <Doughnut data={doughnutData} options={{ plugins: { legend: { position: "bottom", labels: { color: "#9aa4b2" } } }, maintainAspectRatio: false }} />
          </div>
        </div>
      </div>
    </div>
  );
}