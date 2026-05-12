/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* ProximityAlertService.ts - apps/web/src/services/ProximityAlertService.ts */
/* Avisos de proximidad para citas */

import { Appointment } from "@/types/Appointment"
import { getDistanceKm } from "./DistanceService"

interface Position {
  lat: number
  lng: number
}

const DEFAULT_THRESHOLD_KM = 0.2

export function checkProximity(
  appointments: Appointment[],
  current: Position,
  thresholdKm: number = DEFAULT_THRESHOLD_KM
): Appointment[] {
  return appointments.filter((a) => {
    const d = getDistanceKm(current.lat, current.lng, a.lat, a.lng)
    return d <= thresholdKm && a.status === "scheduled"
  })
}
