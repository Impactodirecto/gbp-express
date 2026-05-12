/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* validateCityConsistency.ts - src/domain/geo/validateCityConsistency.ts */
/* PRUEBA 1.4 - Validación de consistencia global */

import type { City } from "./createEmptyCity"

export interface CityConsistencyReport {
  blocksTotalOk: boolean
  businessesTotalOk: boolean
  computedBusinessesTotal: number
}

export function validateCityConsistency(city: City): CityConsistencyReport {
  const computedBusinessesTotal = city.blocks.reduce(
    (sum, block) => sum + block.businessesTotal,
    0
  )

  return {
    blocksTotalOk: city.blocksTotal === city.blocks.length,
    businessesTotalOk: city.businessesTotal === computedBusinessesTotal,
    computedBusinessesTotal
  }
}
