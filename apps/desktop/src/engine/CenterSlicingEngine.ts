/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* CenterSlicingEngine.ts - src/engine/CenterSlicingEngine.ts */
/* Segmentación del centro urbano en sectores radiales equilibrados */

export interface SliceSector {
  id: string
  startAngle: number
  endAngle: number
  cells: Array<{ lat: number; lng: number; count: number }>
  density: number
}

export function sliceCenter(mainCenter, cells, numSlices = 6): SliceSector[] {
  if (!mainCenter || !cells.length) return []

  const cx = mainCenter.lat
  const cy = mainCenter.lng

  const anglePerSlice = (2 * Math.PI) / numSlices

  const sectors = Array.from({ length: numSlices }).map((_, i) => ({
    id: `sector-${i + 1}`,
    startAngle: i * anglePerSlice,
    endAngle: (i + 1) * anglePerSlice,
    cells: [],
    density: 0
  }))

  cells.forEach((c) => {
    const angle = Math.atan2(c.centerLng - cy, c.centerLat - cx)
    const normalized = angle < 0 ? angle + 2 * Math.PI : angle
    const index = Math.floor(normalized / anglePerSlice)
    const sector = sectors[index]
    sector.cells.push(c)
    sector.density += c.count
  })

  return sectors
}
