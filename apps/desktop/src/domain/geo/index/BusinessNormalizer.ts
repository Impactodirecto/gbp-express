/* IMPACTO DIRECTO DIGITAL S.L. - GBP Express */
/* BusinessNormalizer.ts */
/* Ruta: src/domain/geo/index/BusinessNormalizer.ts */
/* MÓDULO 1 / FASE 2 / PASO 1 / PRUEBA 2 */

export type RawBusiness = {
  id: string
  name?: string
  lat?: number
  lng?: number
  address?: string
}

export type NormalizedBusiness = {
  id: string
  name: string | null
  lat: number | null
  lng: number | null
  address: string | null
  missingFields: string[]
}

export function normalizeBusiness(
  business: RawBusiness
): NormalizedBusiness {
  const missingFields: string[] = []

  if (!business.name) missingFields.push("name")
  if (business.lat === undefined) missingFields.push("lat")
  if (business.lng === undefined) missingFields.push("lng")

  return {
    id: business.id,
    name: business.name ?? null,
    lat: business.lat ?? null,
    lng: business.lng ?? null,
    address: business.address ?? null,
    missingFields
  }
}
