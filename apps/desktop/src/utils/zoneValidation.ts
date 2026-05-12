/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* zoneValidation.ts - src/utils/zoneValidation.ts */
/* Validaciones internas para zonas manuales del City Builder */

export function isValidZone(zone) {
  if (!zone) return false

  if (zone.type === "point-zone") {
    return Boolean(zone.coords)
  }

  if (zone.type === "polygon-zone") {
    if (!zone.polygon || zone.polygon.length < 3) return false
  }

  return true
}
