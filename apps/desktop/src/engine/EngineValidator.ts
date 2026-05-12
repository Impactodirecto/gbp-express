/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* EngineValidator.ts - src/engine/EngineValidator.ts */
/* Validación global del motor para detección de incoherencias */

export const EngineValidator = {
  validateZones(zones) {
    const errors = []

    zones.forEach((z) => {
      if (!z.centroid) {
        errors.push(`Zona ${z.id} sin centroid calculado`)
      }
      if (!z.businesses?.length) {
        errors.push(`Zona ${z.id} sin negocios asociados`)
      }
    })

    return errors
  },

  validatePolygons(zones) {
    const errors = []

    zones.forEach(z => {
      if (z.prePolygon && z.prePolygon.length < 3) {
        errors.push(`Polygon inválido en zona ${z.id}`)
      }
    })

    return errors
  },

  validateInventory(inventory) {
    const missingCoords = inventory.filter(b => !b.lat || !b.lng)

    return {
      total: inventory.length,
      missingCoords: missingCoords.length,
      issues: missingCoords
    }
  }
}
