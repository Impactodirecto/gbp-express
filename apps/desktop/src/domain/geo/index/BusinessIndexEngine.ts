/* IMPACTO DIRECTO DIGITAL S.L. - GBP Express */
/* BusinessIndexEngine.ts */
/* Ruta: src/domain/geo/index/BusinessIndexEngine.ts */
/* MÓDULO 1 / FASE 2 / PASO 1 / PRUEBA 1 */

type Business = {
  id: string
  name?: string
  lat?: number
  lng?: number
  address?: string
}

type Block = {
  id: string
  name: string
  businesses: Business[]
}

type City = {
  id: string
  name: string
  blocks: Block[]
}

export type BusinessIndexItem = {
  businessId: string
  blockId: string
  blockName: string
  cityId: string
  cityName: string
}

export function buildBusinessIndex(city: City): BusinessIndexItem[] {
  const index: BusinessIndexItem[] = []

  city.blocks.forEach(block => {
    block.businesses.forEach(business => {
      index.push({
        businessId: business.id,
        blockId: block.id,
        blockName: block.name,
        cityId: city.id,
        cityName: city.name
      })
    })
  })

  return index
}
