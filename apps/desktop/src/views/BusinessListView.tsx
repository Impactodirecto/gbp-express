/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* BusinessListView.tsx - apps/web/src/views/BusinessListView.tsx */
/* Lista de negocios de la zona para agentes */

import { useEffect, useState } from "react"
import { getAssignedZoneId } from "@/auth/ZoneAccessService"

interface Business {
  id: string
  name: string
  address?: string
}

export default function BusinessListView() {
  const [businesses, setBusinesses] = useState<Business[]>([])

  useEffect(() => {
    const zoneId = getAssignedZoneId()
    if (!zoneId) return

    // Placeholder: carga real desde backend en fases posteriores
    setBusinesses([])
  }, [])

  return (
    <div style={{ padding: "12px" }}>
      {businesses.map((b) => (
        <div
          key={b.id}
          style={{
            padding: "10px",
            borderBottom: "1px solid #ddd"
          }}
        >
          <div>{b.name}</div>
          <div style={{ fontSize: 12, color: "#666" }}>{b.address}</div>
        </div>
      ))}
    </div>
  )
}
