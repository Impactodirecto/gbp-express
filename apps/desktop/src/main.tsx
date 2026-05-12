/* IMPACTO DIRECTO DIGITAL S.L. - GBP Express */
/* main.tsx */
/* Ruta: src/main.tsx */
/* FORZADO PASO 4 / PRUEBA 1 */

import React from "react"
import ReactDOM from "react-dom/client"
import App from "./App"
import "./index.css"

// === IMPORTS FORZADOS PASO 4 ===
import { BlockProcessor } from "./domain/geo/processors/BlockProcessor"
import { FakePlacesAdapterMediumLoad } from "./domain/geo/adapters/fake/FakePlacesAdapterMediumLoad"

// === EJECUCIÓN FORZADA PASO 4 ===
async function runPaso4Prueba1() {
  console.log(">>> EJECUTANDO PASO 4 / PRUEBA 1 (FORZADO) <<<")

  const adapter = new FakePlacesAdapterMediumLoad()
  const processor = new BlockProcessor(adapter, adapter)

  await processor.run({
    url: "https://www.google.com/maps/place/@40.4167,-3.7035,17z",
    query: "restaurantes",
    limit: 30
  })

  const result = await processor.run({
    url: "https://www.google.com/maps/place/@40.4167,-3.7035,17z",
    query: "restaurantes",
    limit: 30
  })

  console.log("PASO 4 / PRUEBA 1 RESULTADO:", result)
  console.log("DEDUPES SKIPPED:", result.counts.duplicatesSkipped)
}

// === SE EJECUTA SIEMPRE AL ARRANCAR ===
runPaso4Prueba1()

// === APP ===
ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
