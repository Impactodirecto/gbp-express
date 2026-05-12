/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* ZoneAssignmentEngine.ts - backend/geo/zone/ZoneAssignmentEngine.ts */
/* Motor que asigna zonas a agentes en base a la carga (nº de negocios por zona) */

import { ZoneStatsEngine } from "./ZoneStatsEngine"

export interface AsignacionAgente {
  agente: string
  zonas: string[]
}

export const ZoneAssignmentEngine = {
  asignarZonas(idCiudad: string, agentes: string[], gridSize: number = 5): AsignacionAgente[] {
    if (agentes.length === 0) {
      throw new Error("Debe haber al menos un agente para asignar zonas.")
    }

    // 1. Obtener estadísticas por zona
    const stats = ZoneStatsEngine.generarStats(idCiudad, gridSize)

    // 2. Ordenar zonas por carga (totalNegocios) descendente
    const zonasOrdenadas = [...stats].sort((a, b) => b.totalNegocios - a.totalNegocios)

    // 3. Crear estructura de asignación
    const resultado: AsignacionAgente[] = agentes.map(a => ({
      agente: a,
      zonas: []
    }))

    // 4. Asignación cíclica
    let idx = 0
    for (const zona of zonasOrdenadas) {
      resultado[idx].zonas.push(zona.idZona)
      idx = (idx + 1) % agentes.length // rota entre agentes
    }

    return resultado
  }
}
