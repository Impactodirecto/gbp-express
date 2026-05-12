/* IMPACTO DIRECTO DIGITAL S.L. - GBP Express */
/* CityProgressView.tsx */
/* Ruta: src/screens/CityProgressView.tsx */
/* PASO 5 / PRUEBA 2 — Densidad / progreso */

import { computeCityProgress } from "../domain/geo/utils/cityProgress"

const cityDemo = {
  id: "city-1",
  name: "Ciudad Demo",
  blocks: [
    {
      id: "block-1",
      capacity: 10,
      businesses: [{ id: "b1" }, { id: "b2" }, { id: "b3" }]
    },
    {
      id: "block-2",
      capacity: 10,
      businesses: [{ id: "b4" }, { id: "b5" }]
    }
  ]
}

export default function CityProgressView() {
  const stats = computeCityProgress(cityDemo)

  return (
    <div style={{ padding: 24 }}>
      <h2>{cityDemo.name}</h2>

      <div>Densidad media: {stats.density.toFixed(2)}</div>
      <div>Progreso: {(stats.progress * 100).toFixed(0)}%</div>
    </div>
  )
}
