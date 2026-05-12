/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* OpportunityView.tsx - apps/desktop/src/screens/OpportunityView.tsx */
/* UI de oportunidades comerciales por zona basada en ZoneOpportunityEngine */

import { useEffect, useState } from "react"
import { ZoneOpportunityEngine } from "../../../backend/geo/zone/ZoneOpportunityEngine"

export default function OpportunityView() {
  const [zonas, setZonas] = useState([])
  const [zonaId, setZonaId] = useState("")
  const [zonaSeleccionada, setZonaSeleccionada] = useState(null)

  useEffect(() => {
    const z = ZoneOpportunityEngine.generarOportunidades("C-DEFAULT", 5)
    setZonas(z)
    if (z.length > 0) {
      setZonaId(z[0].idZona)
      setZonaSeleccionada(z[0])
    }
  }, [])

  useEffect(() => {
    if (!zonaId) return
    const zSel = zonas.find((z) => z.idZona === zonaId)
    setZonaSeleccionada(zSel || null)
  }, [zonaId, zonas])

  function renderLista(titulo: string, lista: any[]) {
    return (
      <div style={{ marginBottom: 24 }}>
        <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>
          {titulo} ({lista.length})
        </h3>
        {lista.length === 0 ? (
          <div style={{ fontSize: 14 }}>Sin elementos.</div>
        ) : (
          <ul style={{ marginLeft: 16, fontSize: 14 }}>
            {lista.map((n) => (
              <li key={n.idNegocio}>
                {n.nombre} — {n.direccion}
              </li>
            ))}
          </ul>
        )}
      </div>
    )
  }

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      {/* Panel lateral de zona */}
      <div style={{ width: 340, padding: 20, borderRight: "1px solid #ddd" }}>
        <h2 style={{ fontSize: 22, fontWeight: 600 }}>Oportunidades por zona</h2>

        <select
          value={zonaId}
          onChange={(e) => setZonaId(e.target.value)}
          style={{ marginTop: 10, width: "100%", padding: 8 }}
        >
          {zonas.map((z) => (
            <option key={z.idZona} value={z.idZona}>
              {z.idZona} ({z.totalOportunidades} oportunidades)
            </option>
          ))}
        </select>

        {zonaSeleccionada && (
          <div style={{ marginTop: 20, fontSize: 14 }}>
            <p>
              <strong>Total negocios:</strong> {zonaSeleccionada.totalNegocios}
            </p>
            <p>
              <strong>Total oportunidades:</strong> {zonaSeleccionada.totalOportunidades}
            </p>
          </div>
        )}
      </div>

      {/* Panel principal de oportunidades */}
      <div style={{ flexGrow: 1, padding: 20, overflowY: "auto" }}>
        <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 16 }}>
          Detalle de oportunidades
        </h2>

        {!zonaSeleccionada && <div>Selecciona una zona para ver sus oportunidades.</div>}

        {zonaSeleccionada && (
          <div>
            {renderLista("Negocios sin web", zonaSeleccionada.sinWeb)}
            {renderLista("Negocios sin teléfono", zonaSeleccionada.sinTelefono)}
            {renderLista("Negocios huérfanos", zonaSeleccionada.huerfanas)}
            {renderLista("Negocios con rating bajo", zonaSeleccionada.ratingBajo)}
            {renderLista("Negocios sin horario", zonaSeleccionada.sinHorario)}
          </div>
        )}
      </div>
    </div>
  )
}
