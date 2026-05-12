/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* createEmptyCity.ts - src/domain/geo/createEmptyCity.ts */
/* PRUEBA 1.1 - Creación de ciudad vacía */

export interface City {
  id: string
  name: string
  slug: string
  country: string
  blocks: any[]
  blocksTotal: number
  businessesTotal: number
  createdAt: string
}

export function createEmptyCity(input: {
  name: string
  country: string
}): City {
  const slug = input.name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, "-")

  return {
    id: crypto.randomUUID(),
    name: input.name,
    slug,
    country: input.country,
    blocks: [],
    blocksTotal: 0,
    businessesTotal: 0,
    createdAt: new Date().toISOString()
  }
}
