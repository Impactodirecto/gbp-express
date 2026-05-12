/* IMPACTO DIRECTO DIGITAL S.L. - GBP Express */
/* TestBusinessIndexView.tsx */
/* Ruta: src/screens/TestBusinessIndexView.tsx */
/* MÓDULO 1 / FASE 2 / PASO 1 / PRUEBA 1 */

import { buildBusinessIndex } from "../domain/geo/index/BusinessIndexEngine"

const cityDemo = {
  id: "city-1",
  name: "Ciudad Demo",
  blocks: [
    {
      id: "block-1",
      name: "Centro",
      businesses: [
        { id: "b1" },
        { id: "b2" }
      ]
    },
    {
      id: "block-2",
      name: "Norte",
      businesses: [
        { id: "b3" }
      ]
    }
  ]
}

export default function TestBusinessIndexView() {
  const index = buildBusinessIndex(cityDemo)

  console.log("PASO 1 / PRUEBA 1 — Business Index:", index)

  return (
    <div style={{ padding: 24 }}>
      <h2>Inventario General — {cityDemo.name}</h2>
      <div>Total negocios indexados: {index.length}</div>

      <pre>{JSON.stringify(index, null, 2)}</pre>
    </div>
  )
}
