/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* App.tsx - src/App.tsx */
/* App mínima para entorno de pruebas MÓDULO 1 */

import { HashRouter, Routes, Route, Navigate } from "react-router-dom"
import TestBootView from "./screens/TestBootView"

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/test" replace />} />
        <Route path="/test" element={<TestBootView />} />
      </Routes>
    </HashRouter>
  )
}
