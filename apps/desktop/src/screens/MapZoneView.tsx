/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* MapZoneView.tsx - apps/desktop/src/screens/MapZoneView.tsx */
/* Vista Leaflet que renderiza zonas (polígonos) con colores y estadísticas */

import { useEffect, useState } from "react"
import { MapContainer, TileLayer, Polygon } from "react-leaflet"
import { ZoneStatsEngine } from "../../../backend/geo/zone/ZoneStatsEngine"
import "leaflet/dist/leaflet.css"

export default function MapZoneView() {
  const [zonas, setZonas] = useState([])
  const [zonaSeleccionada, setZonaSeleccionada] = useState(null)

  useEffect(() => {
    const stats = ZoneStatsEngine.generarStats("C-DEFAULT", 5)
    setZonas(stats)
  }, [])

  function colorPorCarga(total) {
    if (total === 0) return "#cccccc"
    if (total < 10) return "#8BC34A"        // verde claro
    if (total < 25) return "#FFC107"        // amarillo
    if (total < 50) return "#FF9800"        // naranja
    return "#F44336"                        // rojo
  }

  function coordenadasDeZona(z) {
    return [
      [z.latMin, z.lngMin],
      [z.latMin, z.lngMax],
      [z.latMax, z.lngMax],
      [z.latMax, z.lngMin]
    ]
  }

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      
      {/* PANEL LATERAL */}
      <div style={{ width: 320, padding: 20, borderRight: "1px solid #ddd" }}>
        <h2 style={{ fontSize: 22, fontWeight: 600 }}>Información de Zona</h2>

        {zonaSeleccionada ? (
          <div style={{ marginTop: 20 }}>
            <p><strong>ID Zona:</strong> {zonaSeleccionada.idZona}</p>
            <p><strong>Total negocios:</strong> {zonaSeleccionada.totalNegocios}</p>
            <p><strong>Huérfanas:</strong> {zonaSeleccionada.totalHuerfanas}</p>
            <p><strong>Sin teléfono:</strong> {zonaSeleccionada.totalSinTelefono}</p>
            <p><strong>Sin web:</strong> {zonaSeleccionada.totalSinWeb}</p>
            <p><strong>Sin horario:</strong> {zonaSeleccionada.totalSinHorario}</p>
            <p><strong>Rating promedio:</strong> {zonaSeleccionada.ratingPromedio}</p>
          </div>
        ) : (
          <p style={{ marginTop: 20 }}>Haz clic en una zona del mapa.</p>
        )}
      </div>

      {/* MAPA */}
      <div style={{ flexGrow: 1 }}>
        <MapContainer
          center={[40.4168, -3.7038]} // Madrid por defecto
          zoom={12}
          style={{ width: "100%", height: "100%" }}
        >
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

          {zonas.map((z) => (
            <Polygon
              key={z.idZona}
              positions={coordenadasDeZona(z)}
              pathOptions={{
                fillColor: colorPorCarga(z.totalNegocios),
                fillOpacity: 0.5,
                color: "#333",
                weight: 1
              }}
              eventHandlers={{
                click: () => setZonaSeleccionada(z)
              }}
            />
          ))}
        </MapContainer>
      </div>
    </div>
  )
}
