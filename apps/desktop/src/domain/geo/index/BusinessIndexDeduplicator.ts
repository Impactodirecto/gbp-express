/* IMPACTO DIRECTO DIGITAL S.L. - GBP Express */
/* BusinessIndexDeduplicator.ts */
/* Ruta: src/domain/geo/index/BusinessIndexDeduplicator.ts */
/* MÓDULO 1 / FASE 2 / PASO 1 / PRUEBA 3 */

import { BusinessIndexItem } from "./BusinessIndexEngine"

export type DeduplicationResult = {
  index: BusinessIndexItem[]
  duplicatesSkipped: number
}

export function deduplicateBusinessIndex(
  items: BusinessIndexItem[]
): DeduplicationResult {
  const seen = new Set<string>()
  const index: BusinessIndexItem[] = []
  let duplicatesSkipped = 0

  items.forEach(item => {
    if (seen.has(item.businessId)) {
      duplicatesSkipped++
      return
    }

    seen.add(item.businessId)
    index.push(item)
  })

  return {
    index,
    duplicatesSkipped
  }
}
