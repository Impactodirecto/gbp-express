/* IMPACTO DIRECTO DIGITAL S.L. - GBP Express */
/* TestBusinessNormalizationView.tsx */
/* Ruta: src/screens/TestBusinessNormalizationView.tsx */
/* MÓDULO 1 / FASE 2 / PASO 1 / PRUEBA 2 */

import { normalizeBusiness } from "../domain/geo/index/BusinessNormalizer"

const businessesDemo = [
  {
    id: "b1",
    name: "Cafetería Centro",
    lat: 40.1,
    lng: -3.7,
    address: "Calle Mayor 1"
  },
  {
    id: "b2",
    lat: 40.2,
    lng: -3.6
  },
  {
    id: "b3",
    name: "Tienda Norte"
  }
]

export default function TestBusinessNormalizationView() {
  const normalized = businessesDemo.map(normalizeBusiness)

  console.log(
    "PASO 1 / PRUEBA 2 — Normalized businesses",
    normalized
  )

  return (
    <div style={{ padding: 24 }}>
      <h2>Normalización de negocios</h2>
      <pre>{JSON.stringify(normalized, null, 2)}</pre>
    </div>
  )
}
