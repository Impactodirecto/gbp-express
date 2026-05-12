/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* Appointment.ts - apps/web/src/types/Appointment.ts */
/* Modelo de datos de cita para Agenda Inteligente en Mapa */

export type AppointmentStatus =
  | "scheduled"
  | "en_route"
  | "completed"
  | "cancelled"
  | "rescheduled"

export interface Appointment {
  id: string
  agentId: string
  businessId: string
  zoneId: string

  date: string
  startTime: string
  endTime?: string

  lat: number
  lng: number
  address?: string

  status: AppointmentStatus

  externalAgentBoxId?: string
  source: "manual" | "agentbox"

  notesBefore?: string
  notesAfter?: string

  createdAt: string
  updatedAt: string
}
