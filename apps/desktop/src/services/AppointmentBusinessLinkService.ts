/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* AppointmentBusinessLinkService.ts - apps/central/src/services/AppointmentBusinessLinkService.ts */
/* Resolución y enlace de citas con entidades de negocio */

import { Appointment } from "@/web/src/types/Appointment"

interface Business {
  id: string
  lat: number
  lng: number
  address?: string
}

export function resolveBusinessForAppointment(
  appointment: Appointment,
  business: Business
) {
  return {
    ...appointment,
    lat: business.lat,
    lng: business.lng,
    address: business.address
  }
}
