/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* BusinessIndexEngine.ts - backend/geo/BusinessIndexEngine.ts */
/* Motor de inventario de ciudad: analiza todos los negocios y genera estadísticas */

import { CiudadStore } from "./CiudadStore"
import { BloqueStore } from "./BloqueStore"
import { NegocioStore } from "./NegocioStore"

export interface CityBusinessSummary {
  idCiudad: string
  totalNegocios: number
  totalHuerfanas: number
  totalSinTelefono: number
  totalSinWeb: number
  totalSinHorario: number
  ratingPromedio: number
}

export const BusinessIndexEngine = {
  generarInventario(idCiudad: string): CityBusinessSummary {
    const ciudad = CiudadStore.getCiudad(idCiudad)
    if (!ciudad) {
      throw new Error("Ciudad no encontrada")
    }

    const bloques = BloqueStore.listBloques().filter(b => b.idCiudad === idCiudad)

    const negocios = bloques.flatMap((b) => NegocioStore.listByBloque(b.idBloque))

    if (negocios.length === 0) {
      return {
        idCiudad,
        totalNegocios: 0,
        totalHuerfanas: 0,
        totalSinTelefono: 0,
        totalSinWeb: 0,
        totalSinHorario: 0,
        ratingPromedio: 0
      }
    }

    let totalHuerfanas = 0
    let totalSinTelefono = 0
    let totalSinWeb = 0
    let totalSinHorario = 0
    let sumaRating = 0
    let cuentaRating = 0

    for (const n of negocios) {
      if (n.flags.huerfana) totalHuerfanas++
      if (n.flags.sinTelefono) totalSinTelefono++
      if (n.flags.sinWeb) totalSinWeb++
      if (n.flags.sinHorario) totalSinHorario++

      if (typeof n.rating === "number") {
        sumaRating += n.rating
        cuentaRating++
      }
    }

    const ratingPromedio =
      cuentaRating > 0 ? parseFloat((sumaRating / cuentaRating).toFixed(2)) : 0

    const resumen: CityBusinessSummary = {
      idCiudad,
      totalNegocios: negocios.length,
      totalHuerfanas,
      totalSinTelefono,
      totalSinWeb,
      totalSinHorario,
      ratingPromedio
    }

    // De momento no lo guardamos en CiudadStore, se devuelve para usar en la UI o exportaciones
    return resumen
  }
}
