/* IMPACTO DIRECTO DIGITAL S.L. - GBP Express */
/* TestBusinessIndexSortingView.tsx */
/* Ruta: src/screens/TestBusinessIndexSortingView.tsx */
/* MÓDULO 1 / FASE 2 / PASO 1 / PRUEBA 4 */

import { buildBusinessIndex } from "../domain/geo/index/BusinessIndexEngine"
import { deduplicateBusinessIndex } from "../domain/geo/index/BusinessIndexDeduplicator"
import { sortBusinessIndex } from "../domain/geo/index/BusinessIndexSorter"

const cityDemo = {
  id: "city-1",
  name: "Ciudad Demo",
  blocks: [
    {
      id: "block-2",
      name: "Norte",
      businesses: [{ id: "b3" }]
    },
    {
      id: "block-1",
      name: "Centro",
      businesses: [{ id: "b2" }, { id: "b1" }]
    }
  ]
}

export default function TestBusinessIndexSortingView() {
  const rawIndex = buildBusinessIndex(cityDemo)
  const deduped = deduplicateBusinessIndex(rawIndex)
  const sorted = sortBusinessIndex(deduped.index)

  console.log("Índice sin ordenar:", deduped.index)
  console.log("Índice ordenado:", sorted)

  return (
    <div style={{ padding: 24 }}>
      <h2>Ordenación del inventario</h2>

      <div>Total negocios: {sorted.length}</div>

      <pre>{JSON.stringify(sorted, null, 2)}</pre>
    </div>
  )
}
