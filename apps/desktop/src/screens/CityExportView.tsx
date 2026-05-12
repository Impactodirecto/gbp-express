/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* CityExportView.tsx - apps/desktop/src/screens/CityExportView.tsx */
/* UI para exportar el inventario completo de la ciudad a CSV */

import { useState } from "react"
import { CityExportEngine } from "../../../backend/geo/CityExportEngine"

export default function CityExportView() {
  const [ruta, setRuta] = useState("")

  function exportar() {
    try {
      const archivo = CityExportEngine.exportarCSV("C-DEFAULT")
      setRuta(archivo)
    } catch (e) {
      alert("No se pudo generar el CSV. Verifique que existen datos.")
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h1 style={{ fontSize: 26, fontWeight: 600 }}>Exportación CSV de Ciudad</h1>

      <button
        onClick={exportar}
        style={{ padding: "8px 20px", fontSize: 16, marginTop: 10 }}
      >
        Exportar Inventario
      </button>

      {ruta && (
        <div style={{ marginTop: 30, fontSize: 16 }}>
          Archivo generado:
          <div style={{ marginTop: 5, fontWeight: 600 }}>{ruta}</div>
        </div>
      )}
    </div>
  )
}
