/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* GbpLeafletManager.ts - src/map/GbpLeafletManager.ts */
/* Motor Leaflet con soporte de polígono de zona y capas */

import L from "leaflet"
import { BusinessVisualModel } from "./visual/BusinessVisualModel"
import { ZoneViewData } from "../types/ZoneViewTypes"
import { useSelectedBusinessStore } from "../store/selectedBusinessStore"

let globalMap: L.Map | null = null
let businessMarkers: L.Marker[] = []
let selectedMarker: L.Marker | null = null
let zonePolygon: L.Polygon | null = null

function buildIcon(style, scale = 1) {
  const size = 14 * scale
  const border = 2 * scale

  return L.divIcon({
    className: "business-pin",
    html: `
      <div style="
        width: ${size}px;
        height: ${size}px;
        background: ${style.color};
        border: ${border}px solid ${style.borderColor ?? "#000"};
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 9px;
        color: white;
        font-weight: bold;
        transition: all 0.15s ease;
      ">
        ${style.flag ?? ""}
      </div>
    `,
    iconSize: [size + border * 2, size + border * 2],
    iconAnchor: [(size + border * 2) / 2, (size + border * 2) / 2]
  })
}

export function createBusinessPin(business) {
  const style = BusinessVisualModel.getStyle(business.status)

  const normalIcon = buildIcon(style, 1)
  const selectedIcon = buildIcon(style, 1.5)

  const marker = L.marker([business.lat, business.lng], { icon: normalIcon })

  marker.on("click", () => {
    const { openBusiness } = useSelectedBusinessStore.getState()

    if (selectedMarker === marker) {
      openBusiness(business)
      return
    }

    if (selectedMarker && selectedMarker !== marker) {
      const prevBusiness = (selectedMarker as any)._business
      const prevStyle = BusinessVisualModel.getStyle(prevBusiness.status)
      selectedMarker.setIcon(buildIcon(prevStyle, 1))
    }

    selectedMarker = marker
    marker.setIcon(selectedIcon)
  })

  ;(marker as any)._business = business

  businessMarkers.push(marker)
  marker.addTo(globalMap!)

  return marker
}

function drawZonePolygon(zone: ZoneViewData) {
  if (!globalMap || !zone.polygon) return

  if (zonePolygon) {
    zonePolygon.remove()
    zonePolygon = null
  }

  zonePolygon = L.polygon(zone.polygon, {
    color: "#2bb9b1",
    weight: 2,
    fillOpacity: 0.15
  })

  zonePolygon.addTo(globalMap)
}

export function updateActiveZone(zone: ZoneViewData | null) {
  if (!globalMap) return

  businessMarkers.forEach((m) => m.remove())
  businessMarkers = []
  selectedMarker = null

  if (zonePolygon) {
    zonePolygon.remove()
    zonePolygon = null
  }

  if (!zone) return

  drawZonePolygon(zone)
  zone.businesses.forEach((b) => createBusinessPin(b))
}

export function createGbpMap(mapId, options) {
  if (globalMap) return globalMap

  globalMap = L.map(mapId).setView([40.4168, -3.7038], 12)

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19
  }).addTo(globalMap)

  return globalMap
}

export function getGbpMap() {
  return globalMap
}

export function destroyGbpMap() {
  if (globalMap) {
    globalMap.remove()
    globalMap = null
  }
}
