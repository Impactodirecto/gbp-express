/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* ZoneBuilderPanel.tsx - src/components/ZoneBuilderPanel.tsx */
/* Panel para crear, listar y gestionar zonas manuales */

import { useZoneBuilderStore } from "../store/zoneBuilderStore"

export default function ZoneBuilderPanel() {
  const { zones, removeZone, updateZone } = useZoneBuilderStore()

  return (
    <div style={{ padding: "16px" }}>
      <h2 style={{ fontSize: 20, fontWeight: 600 }}>Zonas manuales</h2>

      {zones.length === 0 && (
        <div style={{ marginTop: 8 }}>No hay zonas creadas todavía.</div>
      )}

      <ul style={{ marginTop: 12, paddingLeft: 16 }}>
        {zones.map((zone) => (
          <li key={zone.id} style={{ marginBottom: 12 }}>
            <div>
              <strong>{zone.name}</strong> ({zone.type})
            </div>

            <div style={{ fontSize: 12, opacity: 0.7 }}>
              ID: {zone.id}
              <br />
              Creada: {zone.createdAt}
            </div>

            <div style={{ marginTop: 6, display: "flex", gap: "8px" }}>
              <button
                onClick={() => {
                  const newName = prompt("Nuevo nombre de zona:", zone.name)
                  if (newName) updateZone(zone.id, { name: newName })
                }}
              >
                Renombrar
              </button>

              <button
                onClick={() => removeZone(zone.id)}
              >
                Eliminar
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
