/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* GbpMapView.tsx - src/components/GbpMapView.tsx */
/* Vista Leaflet mínima para entorno de pruebas (sin ZoneInspector) */

import { useEffect, useRef } from "react"
import {
  createGbpMap,
  destroyGbpMap,
  getGbpMap,
  updateActiveZone
} from "../map/GbpLeafletManager"
import { useMapSettings } from "../context/MapSettingsContext"
import { ZoneViewData } from "../types/ZoneViewTypes"

interface Props {
  mapId: string
  height?: string
  activeZone?: ZoneViewData | null
}

export default function GbpMapView({
  mapId,
  height = "500px",
  activeZone
}: Props) {
  const ref = useRef<HTMLDivElement | null>(null)
  const { hideGooglePopups } = useMapSettings()

  useEffect(() => {
    createGbpMap(mapId, { hideGooglePopups })
    return () => {
      destroyGbpMap()
    }
  }, [mapId, hideGooglePopups])

  useEffect(() => {
    if (activeZone) {
      updateActiveZone(activeZone)
    }
  }, [activeZone])

  return (
    <div
      id={mapId}
      ref={ref}
      style={{
        width: "100%",
        height
      }}
    />
  )
}
