/* IMPACTO DIRECTO DIGITAL S.L. - GBP Express */
/* BusinessIndexSorter.ts */
/* Ruta: src/domain/geo/index/BusinessIndexSorter.ts */
/* MÓDULO 1 / FASE 2 / PASO 1 / PRUEBA 4 */

import { BusinessIndexItem } from "./BusinessIndexEngine"

export function sortBusinessIndex(
  items: BusinessIndexItem[]
): BusinessIndexItem[] {
  return [...items].sort((a, b) => {
    if (a.cityName !== b.cityName) {
      return a.cityName.localeCompare(b.cityName)
    }

    if (a.blockName !== b.blockName) {
      return a.blockName.localeCompare(b.blockName)
    }

    return a.businessId.localeCompare(b.businessId)
  })
}
