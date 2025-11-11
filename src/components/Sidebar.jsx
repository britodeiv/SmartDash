import React from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import {
  HomeIcon,
  ChartBarIcon,
  UsersIcon,
  Cog6ToothIcon,
  ArrowLeftOnRectangleIcon
} from "@heroicons/react/24/outline";

/**
 * Sidebar usando NavLink para navegação com roteamento.
 * - collapsed: controla largura (prop recebida em Layout).
 * Observação: certifique-se que @heroicons/react esteja instalado.
 */
const items = [
  { to: "/", id: "dashboard", label: "Dashboard", icon: HomeIcon, end: true },
  { to: "/analytics", id: "analytics", label: "Analytics", icon: ChartBarIcon },
  { to: "/users", id: "users", label: "Usuários", icon: UsersIcon },
  { to: "/settings", id: "settings", label: "Configurações", icon: Cog6ToothIcon }
];

export default function Sidebar({ collapsed, setCollapsed }) {
  return (
    <aside className={`transition-all duration-300 ease-out h-screen glass border-r border-white/6 ${collapsed ? "w-20" : "w-64"} p-3 flex flex-col`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-md bg-gradient-to-br from-neonPurple to-neonBlue flex items-center justify-center shadow-neon-glow">
            <span className="font-bold text-black">SD</span>
          </div>
          {!collapsed && (
            <div>
              <h1 className="text-lg font-semibold neon">SmartDash</h1>
              <p className="text-xs text-muted">Neon Corporativo</p>
            </div>
          )}
        </div>

        <button onClick={() => setCollapsed((c) => !c)} className="p-2 rounded-md hover:bg-white/3 transition" aria-label="Toggle sidebar">
          <motion.div animate={{ rotate: collapsed ? 180 : 0 }} transition={{ duration: 0.35 }}>
            <ArrowLeftOnRectangleIcon className="w-5 h-5 text-neonBlue" />
          </motion.div>
        </button>
      </div>

      <nav className="flex-1">
        <ul className="space-y-1">
          {items.map((it) => {
            const Icon = it.icon;
            return (
              <li key={it.id}>
                <NavLink
                  to={it.to}
                  end={it.end}
                  className={({ isActive }) =>
                    `w-full flex items-center gap-3 p-2 rounded-md hover:bg-white/3 transition ${isActive ? "bg-gradient-to-r from-neonBlue/10 to-neonPurple/8 ring-1 ring-neonBlue/20" : ""}`
                  }
                >
                  <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.96 }} className="p-2 rounded-md bg-black/20">
                    <Icon className="w-5 h-5 text-neonBlue" />
                  </motion.div>
                  {!collapsed && <span className="text-sm">{it.label}</span>}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-auto text-xs text-muted">
        <p>© SmartDash</p>
      </div>
    </aside>
  );
}