/* IMPACTO DIRECTO DIGITAL S.L. - GBP Express */
/* inventoryIntegrity.ts */
/* Ruta: src/domain/geo/utils/inventoryIntegrity.ts */
/* PASO 5 / PRUEBA 3 — Integridad de inventario */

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

export function validateCityInventory(city: City) {
  const blockIds = new Set(city.blocks.map(b => b.id))
  const orphanBusinesses: { businessId: string; blockId?: string }[] = []

  city.blocks.forEach(block => {
    if (!blockIds.has(block.id)) {
      block.businesses.forEach(b =>
        orphanBusinesses.push({ businessId: b.id, blockId: block.id })
      )
    }
  })

  return {
    isValid: orphanBusinesses.length === 0,
    orphanBusinesses
  }
}
