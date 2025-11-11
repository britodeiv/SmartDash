import React from "react";

/**
 * Página de configurações - placeholder com opções
 */
export default function Settings() {
  return (
    <div className="space-y-6">
      <div className="glass p-4 rounded-md">
        <h2 className="text-lg font-semibold neon">Configurações</h2>
        <p className="text-sm text-muted">Ajuste preferências da aplicação</p>
      </div>

      <div className="glass p-4 rounded-md">
        <h3 className="font-medium">Preferências</h3>
        <p className="text-sm text-muted">Aqui você pode expandir para opções reais (notificações, integração, etc).</p>
      </div>
    </div>
  );
}