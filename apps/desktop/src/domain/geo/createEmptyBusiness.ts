/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* createEmptyBusiness.ts - src/domain/geo/createEmptyBusiness.ts */
/* PRUEBA 1.3 - Creación de negocio vacío */

import type { Block } from "./createEmptyBlock"
import type { City } from "./createEmptyCity"

export interface Business {
  id: string
  blockId: string
  name: string
  status: "empty"
  createdAt: string
}

export function createEmptyBusiness(
  city: City,
  block: Block,
  name: string
): Business {
  const business: Business = {
    id: crypto.randomUUID(),
    blockId: block.id,
    name,
    status: "empty",
    createdAt: new Date().toISOString()
  }

  block.businesses.push(business)
  block.businessesTotal = block.businesses.length
  city.businessesTotal += 1

  return business
}
