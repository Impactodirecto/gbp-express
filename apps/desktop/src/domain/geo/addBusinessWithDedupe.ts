/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* addBusinessWithDedupe.ts - src/domain/geo/addBusinessWithDedupe.ts */
/* PRUEBA 1.5 - Deduplificación básica en bloque */

import type { City } from "./createEmptyCity"
import type { Block } from "./createEmptyBlock"
import type { Business } from "./createEmptyBusiness"
import { createEmptyBusiness } from "./createEmptyBusiness"

export type DedupeResult =
  | { status: "created"; business: Business }
  | { status: "duplicate"; business: Business }

export function addBusinessWithDedupe(
  city: City,
  block: Block,
  name: string
): DedupeResult {
  const existing = block.businesses.find(
    b => b.name.toLowerCase() === name.toLowerCase()
  )

  if (existing) {
    return {
      status: "duplicate",
      business: existing
    }
  }

  const business = createEmptyBusiness(city, block, name)

  return {
    status: "created",
    business
  }
}
