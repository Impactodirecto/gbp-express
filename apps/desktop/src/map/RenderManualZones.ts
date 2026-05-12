/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* RenderManualZones.ts - src/map/RenderManualZones.ts */
/* Render persistente de zonas manuales sobre el mapa */

import { useEffect } from "react"
import L from "leaflet"
import { useZoneBuilderStore } from "../store/zoneBuilderStore"

export default function RenderManualZones({ map }) {
  const { zones } = useZoneBuilderStore()

  useEffect(() => {
    if (!map) return

    const layers = []

    zones.forEach((zone) => {
      if (zone.type === "point-zone" && zone.coords) {
        const marker = L.marker([zone.coords.lat, zone.coords.lng], {
          title: zone.name
        }).addTo(map)
        layers.push(marker)
      }

      if (zone.type === "polygon-zone" && zone.polygon) {
        const poly = L.polygon(zone.polygon.map(p => [p.lat, p.lng]), {
          color: "purple",
          weight: 2,
          fillOpacity: 0.2
        }).addTo(map)
        layers.push(poly)
      }
    })

    return () => {
      layers.forEach((layer) => map.removeLayer(layer))
    }
  }, [map, zones])

  return null
}
