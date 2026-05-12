/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* AppRouter.tsx - src/routes/AppRouter.tsx */
/* Enrutador principal de vistas para GBP Express */

import { BrowserRouter, Routes, Route } from "react-router-dom"
import { MapProvider } from "../context/MapContext"
import MapScreen from "../screens/MapScreen"

export function AppRouter() {
  return (
    <BrowserRouter>
      <MapProvider>
        <Routes>
          <Route path="/" element={<MapScreen />} />
        </Routes>
      </MapProvider>
    </BrowserRouter>
  )
}
