/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* AppointmentLogService.ts - apps/web/src/services/AppointmentLogService.ts */
/* Registro de eventos y trazabilidad de citas */

export interface AppointmentLog {
  appointmentId: string
  agentId: string
  event: string
  origin: "gbp_express" | "agentbox"
  createdAt: string
}

export function logAppointmentEvent(log: AppointmentLog) {
  const logs = getAppointmentLogs()
  logs.push(log)
  localStorage.setItem("appointmentLogs", JSON.stringify(logs))
}

export function getAppointmentLogs(): AppointmentLog[] {
  const raw = localStorage.getItem("appointmentLogs")
  return raw ? JSON.parse(raw) : []
}

export function getLogsByAppointment(appointmentId: string): AppointmentLog[] {
  return getAppointmentLogs().filter((l) => l.appointmentId === appointmentId)
}
