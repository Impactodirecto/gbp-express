/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* GridEngine.ts - backend/geo/zone/GridEngine.ts */
/* Motor que genera la cuadrícula geográfica base (rejilla de zonas) para el Zone Engine */

import { BloqueStore } from "../BloqueStore"

export interface ZonaGrid {
  idZona: string
  latMin: number
  latMax: number
  lngMin: number
  lngMax: number
}

export const GridEngine = {
  generarGrid(idCiudad: string, gridSize: number = 5): ZonaGrid[] {
    const bloques = BloqueStore.listBloques().filter(b => b.idCiudad === idCiudad)

    if (bloques.length === 0) {
      throw new Error("No existen bloques para esta ciudad.")
    }

    // 1. Determinar límites globales (bounding box completo de ciudad)
    const latitudes = bloques.flatMap(b => [b.boundingBox.north, b.boundingBox.south, b.lat])
    const longitudes = bloques.flatMap(b => [b.boundingBox.east, b.boundingBox.west, b.lng])

    const latMax = Math.max(...latitudes)
    const latMin = Math.min(...latitudes)
    const lngMax = Math.max(...longitudes)
    const lngMin = Math.min(...longitudes)

    // 2. Divisiones
    const latStep = (latMax - latMin) / gridSize
    const lngStep = (lngMax - lngMin) / gridSize

    const zonas: ZonaGrid[] = []

    let contador = 1

    // 3. Crear cada celda de la cuadrícula
    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        const z: ZonaGrid = {
          idZona: `Z-${contador}`,
          latMin: latMin + i * latStep,
          latMax: latMin + (i + 1) * latStep,
          lngMin: lngMin + j * lngStep,
          lngMax: lngMin + (j + 1) * lngStep
        }

        zonas.push(z)
        contador++
      }
    }

    return zonas
  }
}
