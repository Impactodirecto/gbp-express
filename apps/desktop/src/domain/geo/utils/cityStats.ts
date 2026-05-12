/* IMPACTO DIRECTO DIGITAL S.L. - GBP Express */
/* cityStats.ts */
/* Ruta: src/domain/geo/utils/cityStats.ts */
/* PASO 5 / PRUEBA 1 — Totales por ciudad */

type Business = {
  id: string
}

type Block = {
  id: string
  businesses: Business[]
}

type City = {
  id: string
  name: string
  blocks: Block[]
}

export function computeCityTotals(city: City) {
  const blocksCount = city.blocks.length

  const businessesCount = city.blocks.reduce(
    (acc, block) => acc + block.businesses.length,
    0
  )

  return {
    blocksCount,
    businessesCount
  }
}
