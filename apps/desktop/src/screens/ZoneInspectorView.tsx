/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* ZoneInspectorView.tsx - apps/desktop/src/screens/ZoneInspectorView.tsx */
/* Vista de inspección avanzada: muestra negocios por zona y estadísticas de la zona */

import { useEffect, useState } from "react"
import { ZoneStatsEngine } from "../../../backend/geo/zone/ZoneStatsEngine"
import { ZoneBuilder } from "../../../backend/geo/zone/ZoneBuilder"

export default function ZoneInspectorView() {
  const [zonasStats, setZonasStats] = useState([])
  const [zonasDet, setZonasDet] = useState([])
  const [zonaId, setZonaId] = useState("")
  const [zonaSeleccionada, setZonaSeleccionada] = useState(null)
  const [negocios, setNegocios] = useState([])

  useEffect(() => {
    const stats = ZoneStatsEngine.generarStats("C-DEFAULT", 5)
    const det = ZoneBuilder.generarZonasDetalladas("C-DEFAULT", 5)

    setZonasStats(stats)
    setZonasDet(det)

    if (stats.length > 0) {
      setZonaId(stats[0].idZona)
    }
  }, [])

  useEffect(() => {
    if (!zonaId) return

    const zStats = zonasStats.find(z => z.idZona === zonaId)
    const zDet = zonasDet.find(z => z.idZona === zonaId)

    setZonaSeleccionada(zStats)
    setNegocios(zDet ? zDet.negocios : [])
  }, [zonaId, zonasStats, zonasDet])

  function filaColor(n) {
    if (n.flags.huerfana) return "#ffcccc"
    if (n.flags.sinTelefono) return "#fff3cd"
    if (n.flags.sinWeb) return "#ffe0b2"
    return "white"
  }

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      
      {/* PANEL LATERAL */}
      <div style={{ width: 350, padding: 20, borderRight: "1px solid #ddd" }}>
        
        <h2 style={{ fontSize: 22, fontWeight: 600 }}>Zona</h2>

        <select
          value={zonaId}
          onChange={(e) => setZonaId(e.target.value)}
          style={{ marginTop: 10, width: "100%", padding: 8 }}
        >
          {zonasStats.map(z => (
            <option key={z.idZona} value={z.idZona}>
              {z.idZona}
            </option>
          ))}
        </select>

        {zonaSeleccionada && (
          <div style={{ marginTop: 20 }}>
            <p><strong>Total negocios:</strong> {zonaSeleccionada.totalNegocios}</p>
            <p><strong>Huérfanas:</strong> {zonaSeleccionada.totalHuerfanas}</p>
            <p><strong>Sin teléfono:</strong> {zonaSeleccionada.totalSinTelefono}</p>
            <p><strong>Sin web:</strong> {zonaSeleccionada.totalSinWeb}</p>
            <p><strong>Sin horario:</strong> {zonaSeleccionada.totalSinHorario}</p>
            <p><strong>Rating medio:</strong> {zonaSeleccionada.ratingPromedio}</p>
          </div>
        )}
      </div>

      {/* LISTADO DE NEGOCIOS */}
      <div style={{ flexGrow: 1, padding: 20, overflowY: "auto" }}>
        <h2 style={{ fontSize: 22, fontWeight: 600 }}>Negocios de la zona</h2>

        <table style={{ width: "100%", marginTop: 20, borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f0f0f0" }}>
              <th style={{ border: "1px solid #ccc", padding: 8 }}>Nombre</th>
              <th style={{ border: "1px solid #ccc", padding: 8 }}>Dirección</th>
              <th style={{ border: "1px solid #ccc", padding: 8 }}>Teléfono</th>
              <th style={{ border: "1px solid #ccc", padding: 8 }}>Web</th>
              <th style={{ border: "1px solid #ccc", padding: 8 }}>Rating</th>
              <th style={{ border: "1px solid #ccc", padding: 8 }}>Flags</th>
            </tr>
          </thead>

          <tbody>
            {negocios.map(n => (
              <tr key={n.idNegocio} style={{ background: filaColor(n) }}>
                <td style={{ border: "1px solid #ccc", padding: 8 }}>{n.nombre}</td>
                <td style={{ border: "1px solid #ccc", padding: 8 }}>{n.direccion}</td>
                <td style={{ border: "1px solid #ccc", padding: 8 }}>{n.telefono || "-"}</td>
                <td style={{ border: "1px solid #ccc", padding: 8 }}>{n.web || "-"}</td>
                <td style={{ border: "1px solid #ccc", padding: 8 }}>{n.rating || "-"}</td>
                <td style={{ border: "1px solid #ccc", padding: 8 }}>
                  {n.flags.huerfana && "Huérfana "}
                  {n.flags.sinTelefono && "SinTel "}
                  {n.flags.sinWeb && "SinWeb "}
                  {n.flags.sinHorario && "SinHorario "}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  )
}
