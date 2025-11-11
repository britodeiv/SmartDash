import React from "react";
import DataTable from "../components/DataTable";
import { useOutletContext } from "react-router-dom";

/**
 * Página Usuários — reutiliza DataTable (com busca via prop).
 */
export default function Users() {
  const { query } = useOutletContext() || { query: "" };

  return (
    <div className="space-y-6">
      <div className="glass p-4 rounded-md">
        <h2 className="text-lg font-semibold neon">Usuários</h2>
        <p className="text-sm text-muted">Gerencie e visualize usuários</p>
      </div>

      <div className="glass p-4 rounded-md">
        <DataTable query={query} />
      </div>
    </div>
  );
}