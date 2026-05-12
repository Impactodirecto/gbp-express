/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* CreateZoneFromPointButton.tsx - src/components/CreateZoneFromPointButton.tsx */
/* Botón para crear una zona manual a partir del punto seleccionado en el Inspector */

import { useZoneInspectorStore } from "../store/zoneInspectorStore"
import { useZoneBuilderStore } from "../store/zoneBuilderStore"

export default function CreateZoneFromPointButton() {
  const { coords } = useZoneInspectorStore()
  const { addZone } = useZoneBuilderStore()

  const handleCreate = () => {
    if (!coords) return

    const newZone = {
      id: crypto.randomUUID(),
      name: `Zona ${Date.now()}`,
      type: "point-zone",
      coords: { lat: coords.lat, lng: coords.lng },
      polygon: null,
      createdAt: new Date().toISOString()
    }

    addZone(newZone)
  }

  return (
    <button onClick={handleCreate}>
      Crear zona desde punto seleccionado
    </button>
  )
}
