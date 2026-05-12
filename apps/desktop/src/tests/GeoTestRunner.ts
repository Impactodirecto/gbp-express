/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* GeoTestRunner.ts - apps/desktop/src/tests/GeoTestRunner.ts */
/* Runner mínimo para pruebas del Backend Geo (crear ciudad vacía) */

export type GeoCity = {
  id: string
  name: string
  countryCode: string
  createdAt: string
  blocks: any[]
  totals: {
    blocks: number
    businesses: number
  }
}

export function geoTest_createEmptyCity(name: string, countryCode: string): GeoCity {
  const now = new Date().toISOString()
  const city: GeoCity = {
    id: `${countryCode}-${slug(name)}-${Date.now()}`,
    name,
    countryCode,
    createdAt: now,
    blocks: [],
    totals: {
      blocks: 0,
      businesses: 0
    }
  }

  return city
}

function slug(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9\-]/g, "")
}
