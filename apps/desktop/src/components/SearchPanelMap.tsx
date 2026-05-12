/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* SearchPanelMap.tsx - apps/desktop/src/components/SearchPanelMap.tsx */
/* Búsqueda real: geocode → centra → espera a moveend → Overpass BBOX; si 0 → AROUND con radio creciente */

import { useState } from "react"
import { getMapInstance, updateGbpMarkers } from "../map/GbpLeafletManager"
import { fetchPoisInBBox, fetchPoisNear } from "../clients/OsmOverpassClient"

async function geocode(query: string): Promise<{ lat: number; lng: number } | null> {
  const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
    query
  )}&limit=1&accept-language=es`
  const res = await fetch(url, { headers: { Accept: "application/json" } })
  if (!res.ok) return null
  const arr = (await res.json()) as any[]
  if (!Array.isArray(arr) || arr.length === 0) return null
  const lat = parseFloat(arr[0].lat)
  const lng = parseFloat(arr[0].lon)
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null
  return { lat, lng }
}

export default function SearchPanelMap() {
  const [query, setQuery] = useState("")
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState("")

  async function runSearch() {
    if (!query.trim()) return
    const map = getMapInstance()
    if (!map) return

    setLoading(true)
    setStatus("")

    try {
      const pt = await geocode(query)
      if (!pt) {
        setStatus("No se encontró esa ubicación.")
        updateGbpMarkers([])
        return
      }

      // 1) Centrar y ESPERAR a que el mapa termine de moverse (clave para que el BBOX sea el nuevo)
      const targetZoom = Math.max(map.getZoom(), 14)
      const moveDone = new Promise<void>((resolve) => {
        map.once("moveend", () => resolve())
      })
      map.setView([pt.lat, pt.lng], targetZoom)
      await moveDone

      // 2) Primer intento: BBOX visible
      const b = map.getBounds()
      let pois = await fetchPoisInBBox(b.getSouth(), b.getWest(), b.getNorth(), b.getEast(), 350)

      // 3) Si 0, intentos por radio creciente alrededor del centro
      if (!pois || pois.length === 0) {
        const center = map.getCenter()
        // radios en metros (creciente)
        const tries = [800, 1200, 2000, 3500]
        for (const r of tries) {
          // eslint-disable-next-line no-await-in-loop
          const p = await fetchPoisNear(center.lat, center.lng, r, 350)
          if (p.length > 0) {
            pois = p
            break
          }
        }
      }

      // 4) Pintar
      const markers = (pois || []).map((p: any) => ({
        id: p.id,
        name: p.name || "Sin nombre",
        lat: p.lat,
        lng: p.lng,
        address: p.address,
        url: p.website || p.url || "",
        thumbnail: ""
      }))

      updateGbpMarkers(markers as any)
      setStatus(`Encontrados ${markers.length} puntos de interés.`)
      console.log("[GBP] POIs pintados:", markers.length)
    } catch (e) {
      console.error("[GBP] Error búsqueda:", e)
      setStatus("Error de red en la búsqueda.")
      updateGbpMarkers([])
    } finally {
      setLoading(false)
    }
  }

  function handleClear() {
    updateGbpMarkers([])
    setStatus("Mapa limpio")
  }

  return (
    <div style={{ padding: "8px 16px" }}>
      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
        <input
          style={{ width: 420, padding: "6px 8px" }}
          placeholder="Buscar ciudad, barrio o dirección (p. ej. Girona, Bilbao, Valencia)…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && runSearch()}
        />
        <button onClick={runSearch} disabled={loading}>
          {loading ? "Cargando…" : "Buscar en mapa"}
        </button>
        <button onClick={handleClear} disabled={loading}>Limpiar</button>
      </div>
      {status && <div style={{ marginTop: 6, fontSize: 12, opacity: 0.8 }}>{status}</div>}
    </div>
  )
}
