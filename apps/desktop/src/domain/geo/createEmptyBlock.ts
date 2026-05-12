/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* createEmptyBlock.ts - src/domain/geo/createEmptyBlock.ts */
/* PRUEBA 1.2 - Creación de bloque vacío */

import type { City } from "./createEmptyCity"

export interface Block {
  id: string
  cityId: string
  businesses: any[]
  businessesTotal: number
  createdAt: string
}

export function createEmptyBlock(city: City): Block {
  const block: Block = {
    id: crypto.randomUUID(),
    cityId: city.id,
    businesses: [],
    businessesTotal: 0,
    createdAt: new Date().toISOString()
  }

  city.blocks.push(block)
  city.blocksTotal = city.blocks.length

  return block
}
