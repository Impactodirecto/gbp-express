/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* PendingBusinessesLayer.ts - src/map/layers/PendingBusinessesLayer.ts */
/* Capa de visualización de negocios pendientes */

import L from "leaflet"
import { ZoneViewData } from "../../types/ZoneViewTypes"
import { createBusinessPin } from "../GbpLeafletManager"

let pendingMarkers: L.Marker[] = []

export function renderPendingBusinesses(map: L.Map, zone: ZoneViewData) {
  clearPendingBusinesses(map)

  zone.businesses
    .filter((b) => b.status === "pending")
    .forEach((b) => {
      const marker = createBusinessPin(b)
      pendingMarkers.push(marker)
    })
}

export function clearPendingBusinesses(map: L.Map) {
  pendingMarkers.forEach((m) => map.removeLayer(m))
  pendingMarkers = []
}
