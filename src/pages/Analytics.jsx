import React from "react";
import ChartArea from "../components/ChartArea";

/**
 * Página Analytics — pode ser expandida para mais métricas.
 */
export default function Analytics() {
  return (
    <div className="space-y-6">
      <div className="glass p-4 rounded-md">
        <h2 className="text-lg font-semibold neon">Analytics</h2>
        <p className="text-sm text-muted">Visão aprofundada das métricas</p>
      </div>

      <div className="glass p-4 rounded-md">
        <ChartArea />
      </div>
    </div>
  );
}