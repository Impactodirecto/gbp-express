/* IMPACTO DIRECTO DIGITAL S.L. - GBP Express */
/* cityProgress.ts */
/* Ruta: src/domain/geo/utils/cityProgress.ts */
/* PASO 5 / PRUEBA 2 — Densidad / progreso */

type Business = {
  id: string
}

type Block = {
  id: string
  businesses: Business[]
  capacity?: number // capacidad máxima esperada del bloque
}

type City = {
  id: string
  name: string
  blocks: Block[]
}

export function computeCityProgress(city: City) {
  const blocksCount = city.blocks.length

  const businessesCount = city.blocks.reduce(
    (acc, b) => acc + b.businesses.length,
    0
  )

  const totalCapacity = city.blocks.reduce(
    (acc, b) => acc + (b.capacity ?? 0),
    0
  )

  const density =
    blocksCount === 0 ? 0 : businessesCount / blocksCount

  const progress =
    totalCapacity > 0
      ? Math.min(businessesCount / totalCapacity, 1)
      : 0

  return {
    blocksCount,
    businessesCount,
    density,
    progress
  }
}
