/* IMPACTO DIRECTO DIGITAL S.L. - GBP Express */
/* dedupeBusiness.ts */
/* Ruta: src/domain/geo/utils/dedupeBusiness.ts */
/* PASO 4 */

export function buildDedupeKey(b: {
  placeId?: string
  name?: string
  lat?: number
  lng?: number
}) {
  if (b.placeId) return `pid:${b.placeId}`

  const name = (b.name || "").trim().toLowerCase()
  const lat = typeof b.lat === "number" ? b.lat.toFixed(6) : ""
  const lng = typeof b.lng === "number" ? b.lng.toFixed(6) : ""

  return `fallback:${name}:${lat}:${lng}`
}
