/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* ZoneMapView.tsx - apps/web/src/views/ZoneMapView.tsx */
/* Vista de mapa de zona para agentes en movilidad */

import { useEffect } from "react"
import { createGbpMap, updateActiveZone } from "@/map/GbpLeafletManager"
import { getAssignedZoneId } from "@/auth/ZoneAccessService"

export default function ZoneMapView() {
  useEffect(() => {
    const zoneId = getAssignedZoneId()
    if (!zoneId) return

    createGbpMap("agent-zone-map", {})
    // Carga de datos de zona se conecta a backend en pasos posteriores
  }, [])

  return (
    <div
      id="agent-zone-map"
      style={{ width: "100%", height: "100vh" }}
    />
  )
}
