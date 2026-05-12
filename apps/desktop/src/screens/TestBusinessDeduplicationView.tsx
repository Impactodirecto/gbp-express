/* IMPACTO DIRECTO DIGITAL S.L. - GBP Express */
/* TestBusinessDeduplicationView.tsx */
/* Ruta: src/screens/TestBusinessDeduplicationView.tsx */
/* MÓDULO 1 / FASE 2 / PASO 1 / PRUEBA 3 */

import { buildBusinessIndex } from "../domain/geo/index/BusinessIndexEngine"
import { deduplicateBusinessIndex } from "../domain/geo/index/BusinessIndexDeduplicator"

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
        { id: "b2" }, // duplicado
        { id: "b3" }
      ]
    }
  ]
}

export default function TestBusinessDeduplicationView() {
  const rawIndex = buildBusinessIndex(cityDemo)
  const result = deduplicateBusinessIndex(rawIndex)

  console.log("Índice original:", rawIndex)
  console.log("Índice deduplicado:", result)

  return (
    <div style={{ padding: 24 }}>
      <h2>Deduplificación de inventario</h2>

      <div>Total original: {rawIndex.length}</div>
      <div>Total deduplicado: {result.index.length}</div>
      <div>Duplicados descartados: {result.duplicatesSkipped}</div>

      <pre>{JSON.stringify(result.index, null, 2)}</pre>
    </div>
  )
}
