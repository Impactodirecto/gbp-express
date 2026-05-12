/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* AppointmentFilterService.ts - apps/web/src/services/AppointmentFilterService.ts */
/* Filtros operativos para citas */

import { Appointment } from "@/types/Appointment"

interface FilterOptions {
  maxDistanceKm?: number
  status?: string
  fromTime?: string
  toTime?: string
}

export function filterAppointments(
  appointments: Appointment[],
  options: FilterOptions
): Appointment[] {
  return appointments.filter((a) => {
    if (options.status && a.status !== options.status) return false
    if (options.fromTime && a.startTime < options.fromTime) return false
    if (options.toTime && a.startTime > options.toTime) return false
    return true
  })
}
