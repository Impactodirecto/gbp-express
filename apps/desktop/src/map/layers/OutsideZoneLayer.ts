/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* OutsideZoneLayer.ts - src/map/layers/OutsideZoneLayer.ts */
/* Capa de visualización de negocios fuera de zona */

import L from "leaflet"
import { ZoneViewData } from "../../types/ZoneViewTypes"

let outsideMarkers: L.Marker[] = []

export function renderOutsideZoneBusinesses(map: L.Map, zone: ZoneViewData) {
  clearOutsideZoneBusinesses(map)

  if (!zone.polygon) return

  const polygon = L.polygon(zone.polygon)

  zone.businesses.forEach((b) => {
    const point = L.latLng(b.lat, b.lng)
    if (!polygon.getBounds().contains(point)) {
      const marker = L.circleMarker(point, {
        radius: 6,
        color: "#ff4d4f",
        fillOpacity: 0.8
      })
      marker.addTo(map)
      outsideMarkers.push(marker)
    }
  })
}

export function clearOutsideZoneBusinesses(map: L.Map) {
  outsideMarkers.forEach((m) => map.removeLayer(m))
  outsideMarkers = []
}
