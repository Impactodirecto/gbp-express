/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* PerformanceMetricsService.ts - apps/web/src/services/PerformanceMetricsService.ts */
/* Cálculo de métricas de desempeño del agente */

import { Appointment } from "@/types/Appointment"

export interface PerformanceMetrics {
  total: number
  completed: number
  cancelled: number
  completionRate: number
}

export function calculateMetrics(
  appointments: Appointment[]
): PerformanceMetrics {
  const total = appointments.length
  const completed = appointments.filter(a => a.status === "completed").length
  const cancelled = appointments.filter(a => a.status === "cancelled").length

  return {
    total,
    completed,
    cancelled,
    completionRate: total ? completed / total : 0
  }
}
