/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* CitySummaryEngine.ts - backend/geo/CitySummaryEngine.ts */
/* Motor que consolida el estado general de una ciudad: totales, densidad y progreso */

import { CiudadStore } from "./CiudadStore"
import { BloqueStore } from "./BloqueStore"

export const CitySummaryEngine = {
  generarResumen(idCiudad: string) {
    const ciudad = CiudadStore.getCiudad(idCiudad)
    if (!ciudad) throw new Error("Ciudad no encontrada")

    const bloques = BloqueStore.listBloques().filter(b => b.idCiudad === idCiudad)

    const totalBloques = bloques.length
    const bloquesProcesados = bloques.filter(b => b.estado === "completo").length
    const totalNegocios = bloques.reduce((acc, b) => acc + (b.totalNegocios || 0), 0)

    const densidadGlobal = totalBloques > 0
      ? parseFloat((totalNegocios / totalBloques).toFixed(2))
      : 0

    const resumenActualizado = CiudadStore.updateCiudad(idCiudad, {
      totalBloques,
      bloquesProcesados,
      totalNegocios,
      densidadGlobal
    })

    return resumenActualizado
  }
}
