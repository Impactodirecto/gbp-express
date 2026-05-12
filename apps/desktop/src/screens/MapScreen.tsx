/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* MapScreen.tsx - src/screens/MapScreen.tsx */
/* Vista Leaflet con panel de búsqueda; sin botones DEMO ni TEST */

import GbpMapView from "../components/GbpMapView"
import SearchPanelMap from "../components/SearchPanelMap"

export default function MapScreen() {
  return (
    <div style={{ width: "100%", height: "100vh", background: "white" }}>
      <div style={{ padding: "10px 16px", fontSize: 22, fontWeight: 600 }}>
        Vista Mapa Leaflet
      </div>

      <SearchPanelMap />

      <GbpMapView mapId="gbp-map" height="75vh" />
    </div>
  )
}
