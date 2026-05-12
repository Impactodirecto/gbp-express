/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* ZoneInspectorPanel.tsx - apps/desktop/src/components/ZoneInspectorPanel.tsx */
/* Panel UI para activar y desactivar el modo Zone Inspector */

import { useState } from "react"

export default function ZoneInspectorPanel() {
  const [enabled, setEnabled] = useState(false)

  function toggleInspector() {
    const next = !enabled
    setEnabled(next)
    console.log("[ZoneInspector] enabled:", next)
  }

  return (
    <div
      style={{
        position: "absolute",
        top: 20,
        right: 20,
        zIndex: 1000,
        backgroundColor: "#ffffff",
        border: "1px solid #ccc",
        padding: "12px 16px",
        borderRadius: 6,
        boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
        minWidth: 220
      }}
    >
      <div
        style={{
          fontWeight: 600,
          marginBottom: 10
        }}
      >
        Zone Inspector
      </div>

      <button
        onClick={toggleInspector}
        style={{
          width: "100%",
          padding: "8px 12px",
          backgroundColor: enabled ? "#c62828" : "#1565c0",
          color: "#ffffff",
          border: "none",
          borderRadius: 4,
          cursor: "pointer",
          fontWeight: 500
        }}
      >
        {enabled ? "Desactivar Inspector" : "Activar Inspector"}
      </button>

      <div
        style={{
          marginTop: 10,
          fontSize: 12,
          color: "#555"
        }}
      >
        Estado: {enabled ? "ACTIVO" : "INACTIVO"}
      </div>
    </div>
  )
}
