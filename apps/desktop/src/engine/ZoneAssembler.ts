/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* ZoneAssembler.ts - src/engine/ZoneAssembler.ts */
/* Ensamblaje de sectores centrales y clusters periféricos en zonas automáticas */

export function assembleZones(mainCenter, sectors, clusters) {
  if (!mainCenter || !sectors.length) return []

  const zones = sectors.map((sector, i) => ({
    id: `zona-auto-${i + 1}`,
    sectorId: sector.id,
    centerCells: sector.cells,
    peripheryClusters: [],
    businesses: [],
    centroid: null,
    prePolygon: []
  }))

  clusters.forEach((cl) => {
    const sectorIndex = cl.sectorCandidate
    if (zones[sectorIndex]) {
      zones[sectorIndex].peripheryClusters.push(cl)
    }
  })

  zones.forEach((zone) => {
    const businessList = []

    zone.centerCells.forEach((cell) => {
      if (cell.businesses) businessList.push(...cell.businesses)
    })

    zone.peripheryClusters.forEach((cl) => {
      businessList.push(...cl.businesses)
    })

    zone.businesses = businessList

    if (businessList.length) {
      const lat = businessList.reduce((a, b) => a + b.lat, 0) / businessList.length
      const lng = businessList.reduce((a, b) => a + b.lng, 0) / businessList.length
      zone.centroid = { lat, lng }
    }
  })

  return zones
}
