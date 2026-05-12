/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* appointments.ts - apps/central/src/api/appointments.ts */
/* Endpoints API para gestión de citas */

import { Appointment } from "@/web/src/types/Appointment"

export async function createAppointment(data: Appointment) {
  return data
}

export async function getAppointmentsByAgent(agentId: string) {
  return []
}

export async function getAppointmentsByDate(agentId: string, date: string) {
  return []
}

export async function updateAppointmentStatus(
  appointmentId: string,
  status: string
) {
  return { appointmentId, status }
}

export async function syncAppointmentsFromAgentBox(agentId: string) {
  return []
}
