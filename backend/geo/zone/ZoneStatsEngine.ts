/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* ZoneStatsEngine.ts - backend/geo/zone/ZoneStatsEngine.ts */
/* Motor analítico: genera estadísticas por zona a partir de ZoneBuilder */

import { ZoneBuilder } from "./ZoneBuilder"

export interface ZonaStats {
  idZona: string
  totalNegocios: number
  totalHuerfanas: number
  totalSinTelefono: number
  totalSinWeb: number
  totalSinHorario: number
  ratingPromedio: number
}

export const ZoneStatsEngine = {
  generarStats(idCiudad: string, gridSize: number = 5): ZonaStats[] {
    const zonasDetalladas = ZoneBuilder.generarZonasDetalladas(idCiudad, gridSize)

    return zonasDetalladas.map(z => {
      let totalHuerfanas = 0
      let totalSinTelefono = 0
      let totalSinWeb = 0
      let totalSinHorario = 0
      let acumuladoRating = 0
      let contadorRating = 0

      for (const n of z.negocios) {
        if (n.flags.huerfana) totalHuerfanas++
        if (n.flags.sinTelefono) totalSinTelefono++
        if (n.flags.sinWeb) totalSinWeb++
        if (n.flags.sinHorario) totalSinHorario++

        if (typeof n.rating === "number") {
          acumuladoRating += n.rating
          contadorRating++
        }
      }

      const ratingPromedio =
        contadorRating > 0 ? parseFloat((acumuladoRating / contadorRating).toFixed(2)) : 0

      return {
        idZona: z.idZona,
        totalNegocios: z.negocios.length,
        totalHuerfanas,
        totalSinTelefono,
        totalSinWeb,
        totalSinHorario,
        ratingPromedio
      }
    })
  }
}
