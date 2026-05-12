/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* ZoneBuilder.ts - backend/geo/zone/ZoneBuilder.ts */
/* Motor que asigna negocios a las zonas generadas por el GridEngine */

import { GridEngine, ZonaGrid } from "./GridEngine"
import { BloqueStore } from "../BloqueStore"
import { NegocioStore } from "../NegocioStore"

export interface ZonaDetallada {
  idZona: string
  latMin: number
  latMax: number
  lngMin: number
  lngMax: number
  negocios: any[]
}

export const ZoneBuilder = {
  generarZonasDetalladas(idCiudad: string, gridSize: number = 5): ZonaDetallada[] {
    // 1. Obtener la rejilla base
    const grid: ZonaGrid[] = GridEngine.generarGrid(idCiudad, gridSize)

    // 2. Obtener todos los bloques y negocios de ciudad
    const bloques = BloqueStore.listBloques().filter(b => b.idCiudad === idCiudad)
    const negocios = bloques.flatMap(b => NegocioStore.listByBloque(b.idBloque))

    // 3. Preparar estructura de zonas detalladas
    const zonasDetalladas: ZonaDetallada[] = grid.map(z => ({
      idZona: z.idZona,
      latMin: z.latMin,
      latMax: z.latMax,
      lngMin: z.lngMin,
      lngMax: z.lngMax,
      negocios: []
    }))

    // 4. Asignar cada negocio a su zona
    for (const n of negocios) {
      const zona = zonasDetalladas.find(z =>
        n.lat >= z.latMin &&
        n.lat <= z.latMax &&
        n.lng >= z.lngMin &&
        n.lng <= z.lngMax
      )

      if (zona) {
        zona.negocios.push(n)
      }
    }

    return zonasDetalladas
  }
}
