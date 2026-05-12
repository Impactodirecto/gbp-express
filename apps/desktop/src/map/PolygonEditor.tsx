/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* PolygonEditor.tsx - src/map/PolygonEditor.tsx */
/* Editor básico para dibujar polígonos manuales sobre el mapa */

import { useEffect } from "react"
import L from "leaflet"
import { useZoneBuilderStore } from "../store/zoneBuilderStore"

export default function PolygonEditor({ map, zoneId }) {
  const { updateZone } = useZoneBuilderStore()

  useEffect(() => {
    if (!map) return

    let points = []
    const tempLine = L.polyline([], { color: "blue" }).addTo(map)

    const handleClick = (e) => {
      points.push(e.latlng)
      tempLine.addLatLng(e.latlng)
    }

    const handleFinish = () => {
      if (points.length >= 3) {
        updateZone(zoneId, {
          polygon: points.map((p) => ({ lat: p.lat, lng: p.lng })),
          coords: null
        })
      }

      map.off("click", handleClick)
      map.off("contextmenu", handleFinish)
      map.removeLayer(tempLine)
    }

    map.on("click", handleClick)
    map.on("contextmenu", handleFinish)

    return () => {
      map.off("click", handleClick)
      map.off("contextmenu", handleFinish)
      map.removeLayer(tempLine)
    }
  }, [map, zoneId, updateZone])

  return null
}
