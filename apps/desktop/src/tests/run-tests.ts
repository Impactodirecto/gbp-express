/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* run-tests.ts - src/tests/run-tests.ts */
/* Ejecuta TestEngineSuite cargando JSON manualmente */

import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"
import { runEngineTests } from "./TestEngineSuite.ts"

// Fix ES Modules para obtener __dirname
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Función para cargar JSON desde la carpeta samples
function loadJSON(name: string) {
  const filePath = path.join(__dirname, "samples", name)
  const raw = fs.readFileSync(filePath, "utf-8")
  return JSON.parse(raw)
}

function execute(name: string, filename: string) {
  console.log("TEST SUITE — " + name)
  console.log("-----------------------------------")

  const dataset = loadJSON(filename)

  // Aún no estamos generando zonas reales en esta fase
  const zones: any[] = []

  const results = runEngineTests({ zones, inventory: dataset })
  console.log(JSON.stringify(results, null, 2))
  console.log("")
}

execute("DATASET 500 NEGOCIOS", "sample-500.json")
execute("DATASET 2000 NEGOCIOS", "sample-2000.json")
execute("DATASET 10000 NEGOCIOS", "sample-10000.json")
