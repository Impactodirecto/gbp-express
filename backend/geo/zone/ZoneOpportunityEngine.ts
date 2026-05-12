/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* ZoneOpportunityEngine.ts - backend/geo/zone/ZoneOpportunityEngine.ts */
/* Motor de detección de oportunidades comerciales por zona */

import { ZoneBuilder } from "./ZoneBuilder"

export interface OportunidadesZona {
  idZona: string
  totalNegocios: number
  sinWeb: any[]
  sinTelefono: any[]
  huerfanas: any[]
  ratingBajo: any[]
  sinHorario: any[]
  totalOportunidades: number
}

export const ZoneOpportunityEngine = {
  generarOportunidades(idCiudad: string, gridSize: number = 5): OportunidadesZona[] {
    const zonasDetalladas = ZoneBuilder.generarZonasDetalladas(idCiudad, gridSize)

    return zonasDetalladas.map(z => {
      const sinWeb: any[] = []
      const sinTelefono: any[] = []
      const huerfanas: any[] = []
      const ratingBajo: any[] = []
      const sinHorario: any[] = []

      for (const n of z.negocios) {
        if (n.flags?.sinWeb) sinWeb.push(n)
        if (n.flags?.sinTelefono) sinTelefono.push(n)
        if (n.flags?.huerfana) huerfanas.push(n)
        if (n.flags?.sinHorario) sinHorario.push(n)
        if (typeof n.rating === "number" && n.rating < 3.5) ratingBajo.push(n)
      }

      const totalOportunidades =
        sinWeb.length +
        sinTelefono.length +
        huerfanas.length +
        ratingBajo.length +
        sinHorario.length

      return {
        idZona: z.idZona,
        totalNegocios: z.negocios.length,
        sinWeb,
        sinTelefono,
        huerfanas,
        ratingBajo,
        sinHorario,
        totalOportunidades
      }
    })
  },

  generarOportunidadesDeZona(
    idCiudad: string,
    idZona: string,
    gridSize: number = 5
  ): OportunidadesZona | null {
    const todas = this.generarOportunidades(idCiudad, gridSize)
    return todas.find(z => z.idZona === idZona) || null
  }
}
