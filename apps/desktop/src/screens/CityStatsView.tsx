/* IMPACTO DIRECTO DIGITAL S.L. - GBP Express */
/* CityStatsView.tsx */
/* Ruta: src/screens/CityStatsView.tsx */
/* PASO 5 / PRUEBA 1 — Totales por ciudad */

import { computeCityTotals } from "../domain/geo/utils/cityStats"

const cityDemo = {
  id: "city-1",
  name: "Ciudad Demo",
  blocks: [
    {
      id: "block-1",
      businesses: [
        { id: "b1" },
        { id: "b2" },
        { id: "b3" }
      ]
    },
    {
      id: "block-2",
      businesses: [
        { id: "b4" },
        { id: "b5" }
      ]
    }
  ]
}

export default function CityStatsView() {
  const totals = computeCityTotals(cityDemo)

  return (
    <div style={{ padding: 24 }}>
      <h2>{cityDemo.name}</h2>

      <div>Total de bloques: {totals.blocksCount}</div>
      <div>Total de negocios: {totals.businessesCount}</div>
    </div>
  )
}
