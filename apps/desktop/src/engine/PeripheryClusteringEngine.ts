/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* PeripheryClusteringEngine.ts - src/engine/PeripheryClusteringEngine.ts */
/* Agrupación de negocios periféricos en clusters por proximidad */

export function clusterPeriphery(
  businesses,
  mainCenter,
  sectors,
  distanceThreshold = 0.005
) {
  if (!businesses.length) return []

  const clusters = []
  const visited = new Set()

  const dist = (a, b) =>
    Math.sqrt((a.lat - b.lat) ** 2 + (a.lng - b.lng) ** 2)

  for (let i = 0; i < businesses.length; i++) {
    if (visited.has(i)) continue

    const cluster = []
    const queue = [i]
    visited.add(i)

    while (queue.length) {
      const idx = queue.shift()
      const base = businesses[idx]
      cluster.push(base)

      for (let j = 0; j < businesses.length; j++) {
        if (!visited.has(j) && dist(base, businesses[j]) < distanceThreshold) {
          visited.add(j)
          queue.push(j)
        }
      }
    }

    const centroid = {
      lat: cluster.reduce((a, c) => a + c.lat, 0) / cluster.length,
      lng: cluster.reduce((a, c) => a + c.lng, 0) / cluster.length
    }

    const angle = Math.atan2(
      centroid.lng - mainCenter.lng,
      centroid.lat - mainCenter.lat
    )
    const normalized = angle < 0 ? angle + 2 * Math.PI : angle

    const anglePerSector = (2 * Math.PI) / sectors.length
    const sectorIndex = Math.floor(normalized / anglePerSector)

    clusters.push({
      id: `cluster-${clusters.length + 1}`,
      centroid,
      businesses: cluster,
      sectorCandidate: sectorIndex
    })
  }

  return clusters
}
