/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* MapDebugActions.tsx - src/components/MapDebugActions.tsx */
/* Botones debug: abrir sidebar demo, DEMO markers relativos y carga REAL OSM */

import { useState } from "react"
import GbpPopup from "../map/GbpPopupManager"
import { getMapInstance, updateGbpMarkers } from "../map/GbpLeafletManager"
import { fetchPoisInBBox } from "../clients/OsmOverpassClient"

export default function MapDebugActions() {
  const [loading, setLoading] = useState<"none" | "demo" | "real">("none")

  function openSidebarDemo() {
    GbpPopup.open({
      id: "demo-impdirect",
      title: "Demo Café Impacto Directo",
      address: "Puerta del Sol, 28013 Madrid",
      phone: "+34 910 000 000",
      website: "https://impactodirecto.eu",
      rating: 4.6,
      reviews: 128,
      url: "https://maps.google.com/?q=Puerta%20del%20Sol",
      photoUrl: null
    })
  }

  async function loadDemoMarkersRelativeToView() {
    const map = getMapInstance()
    if (!map) return
    setLoading("demo")

    try {
      const center = map.getCenter()
      const zoom = map.getZoom()
      const base = zoom >= 15 ? 0.0015 : zoom >= 13 ? 0.003 : zoom >= 11 ? 0.008 : 0.02

      const markers: any[] = []
      let idx = 1
      for (let i = -2; i <= 2; i++) {
        for (let j = -2; j <= 2; j++) {
          const lat = center.lat + i * base
          const lng = center.lng + j * base
          markers.push({
            id: `demo-${idx}`,
            name: `Demo POI #${idx}`,
            lat, lng,
            address: `Cerca de ${lat.toFixed(4)}, ${lng.toFixed(4)}`,
            url: "https://maps.google.com",
            thumbnail: ""
          })
          idx++
        }
      }
      updateGbpMarkers(markers)
    } finally {
      setLoading("none")
    }
  }

  async function loadRealFromOSM() {
    const map = getMapInstance()
    if (!map) return
    setLoading("real")

    try {
      const b = map.getBounds()
      const south = b.getSouth()
      const north = b.getNorth()
      const west = b.getWest()
      const east = b.getEast()

      const pois = await fetchPoisInBBox(south, west, north, east, 250)
      updateGbpMarkers(pois as any)
    } finally {
      setLoading("none")
    }
  }

  return (
    <div style={{ display: "flex", gap: 12, alignItems: "center", padding: "0 16px 8px" }}>
      <button onClick={openSidebarDemo}>Abrir Sidebar DEMO</button>
      <button onClick={loadDemoMarkersRelativeToView} disabled={loading !== "none"}>
        {loading === "demo" ? "Cargando DEMO…" : "Cargar Markers DEMO"}
      </button>
      <button onClick={loadRealFromOSM} disabled={loading !== "none"}>
        {loading === "real" ? "Buscando OSM…" : "Cargar reales (OSM)"}
      </button>
      <span style={{ fontSize: 12, opacity: .7 }}>
        DEMO = grid sintético; OSM = POIs reales en el recuadro visible.
      </span>
    </div>
  )
}
