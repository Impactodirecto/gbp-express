/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* RouteOptimizationService.ts - apps/web/src/services/RouteOptimizationService.ts */
/* Optimización básica de orden de visitas */

import { Appointment } from "@/types/Appointment"
import { getDistanceKm } from "./DistanceService"

interface Position {
  lat: number
  lng: number
}

export function optimizeRoute(
  appointments: Appointment[],
  start: Position
): Appointment[] {
  let remaining = [...appointments]
  const result: Appointment[] = []
  let current = start

  while (remaining.length) {
    remaining.sort((a, b) => {
      const da = getDistanceKm(current.lat, current.lng, a.lat, a.lng)
      const db = getDistanceKm(current.lat, current.lng, b.lat, b.lng)
      return da - db
    })

    const next = remaining.shift()!
    result.push(next)
    current = { lat: next.lat, lng: next.lng }
  }

  return result
}
