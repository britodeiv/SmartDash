import React, { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

/**
 * Layout com Sidebar + Topbar para páginas autenticadas.
 * Gerencia collapsed, darkMode, query — passa para Topbar/Sidebar.
 */
export default function Layout() {
  const [collapsed, setCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [query, setQuery] = useState("");

  // Carrega preferência do tema
  useEffect(() => {
    try {
      const saved = localStorage.getItem("smartdash:theme");
      if (saved) {
        setDarkMode(saved === "dark");
      } else {
        const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
        setDarkMode(prefersDark);
      }
    } catch (e) {}
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      root.classList.remove("light");
      try { localStorage.setItem("smartdash:theme", "dark"); } catch {}
    } else {
      root.classList.remove("dark");
      root.classList.add("light");
      try { localStorage.setItem("smartdash:theme", "light"); } catch {}
    }
    root.style.colorScheme = darkMode ? "dark" : "light";
  }, [darkMode]);

  return (
    <div className="min-h-screen flex transition-colors duration-500">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />

      <div className="flex-1 flex flex-col">
        <Topbar
          collapsed={collapsed}
          onToggle={() => setCollapsed((c) => !c)}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          query={query}
          setQuery={setQuery}
        />

        <main className="p-6 sm:p-8">
          <Outlet context={{ query }} />
        </main>
      </div>
    </div>
  );
}