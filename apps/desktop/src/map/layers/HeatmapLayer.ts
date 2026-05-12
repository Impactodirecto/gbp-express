/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* HeatmapLayer.ts - src/map/layers/HeatmapLayer.ts */
/* Capa Heatmap para visualización avanzada de densidad */

import L from "leaflet"
import "leaflet.heat"
import { ZoneViewData } from "../../types/ZoneViewTypes"

let heatLayer: any = null

export function renderHeatmap(map: L.Map, zone: ZoneViewData) {
  if (heatLayer) {
    map.removeLayer(heatLayer)
    heatLayer = null
  }

  const points = zone.businesses.map((b) => [b.lat, b.lng, 1])

  heatLayer = (L as any).heatLayer(points, {
    radius: 25,
    blur: 18,
    maxZoom: 17
  })

  heatLayer.addTo(map)
}

export function removeHeatmap(map: L.Map) {
  if (heatLayer) {
    map.removeLayer(heatLayer)
    heatLayer = null
  }
}
