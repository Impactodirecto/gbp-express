/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* ZoneMapView.tsx - src/map/ZoneMapView.tsx */
/* Visualización de zonas automáticas generadas por el Zone Engine */

import { useEffect } from "react"
import L from "leaflet"

export default function ZoneMapView({ map, zones }) {
  useEffect(() => {
    if (!map || !zones?.length) return

    const layers = []

    zones.forEach((zone, index) => {
      if (!zone.businesses || !zone.businesses.length) return

      const points = zone.businesses.map((b) => [b.lat, b.lng])
      const hull = convexHull(points)

      const poly = L.polygon(hull, {
        color: zoneColor(index),
        weight: 2,
        fillOpacity: 0.25
      }).addTo(map)

      layers.push(poly)

      if (zone.centroid) {
        const marker = L.circleMarker([zone.centroid.lat, zone.centroid.lng], {
          radius: 4,
          color: zoneColor(index)
        }).addTo(map)

        layers.push(marker)
      }
    })

    return () => {
      layers.forEach((layer) => map.removeLayer(layer))
    }
  }, [map, zones])

  return null
}

function zoneColor(i) {
  const colors = ["red", "green", "blue", "orange", "purple", "teal"]
  return colors[i % colors.length]
}

/* Algoritmo simple para generar envolvente convexa para la zona */
function convexHull(points) {
  if (points.length < 3) return points
  points = points.sort()

  const cross = (o, a, b) =>
    (a[0] - o[0]) * (b[1] - o[1]) -
    (a[1] - o[1]) * (b[0] - o[0])

  const lower = []
  for (const p of points) {
    while (lower.length >= 2 &&
      cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0
    ) {
      lower.pop()
    }
    lower.push(p)
  }

  const upper = []
  for (let i = points.length - 1; i >= 0; i--) {
    const p = points[i]
    while (upper.length >= 2 &&
      cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0
    ) {
      upper.pop()
    }
    upper.push(p)
  }

  upper.pop()
  lower.pop()
  return lower.concat(upper)
}
