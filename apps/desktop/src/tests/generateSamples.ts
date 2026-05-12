/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* generateSamples.ts - src/tests/generateSamples.ts */
/* Generador de datasets sintéticos para pruebas del motor */

import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"

type Business = {
  id: string
  name: string
  lat: number
  lng: number
  category: string
}

// ES MODULE FIX: reproducir __dirname en módulos ESM
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

function makeDataset(n: number): Business[] {
  const data: Business[] = []
  const baseLat = 4.6
  const baseLng = -74.1
  const categories = ["comida", "tienda", "servicio", "salud", "moda"]

  for (let i = 0; i < n; i++) {
    const lat = baseLat + (Math.random() - 0.5) * 0.1
    const lng = baseLng + (Math.random() - 0.5) * 0.1

    data.push({
      id: `biz_${i + 1}`,
      name: `Negocio ${i + 1}`,
      lat,
      lng,
      category: categories[Math.floor(Math.random() * categories.length)]
    })
  }

  return data
}

function ensureSamplesDir() {
  const samplesDir = path.resolve(__dirname, "samples")
  if (!fs.existsSync(samplesDir)) {
    fs.mkdirSync(samplesDir, { recursive: true })
  }
  return samplesDir
}

function writeDataset(filename: string, data: Business[]) {
  const samplesDir = ensureSamplesDir()
  const fullPath = path.join(samplesDir, filename)
  fs.writeFileSync(fullPath, JSON.stringify(data, null, 2), "utf-8")
  console.log(`Generado: ${fullPath} (${data.length} registros)`)
}

function main() {
  writeDataset("sample-500.json", makeDataset(500))
  writeDataset("sample-2000.json", makeDataset(2000))
  writeDataset("sample-10000.json", makeDataset(10000))
}

main()
