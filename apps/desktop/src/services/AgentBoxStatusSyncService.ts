/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* AgentBoxStatusSyncService.ts - apps/web/src/services/AgentBoxStatusSyncService.ts */
/* Sincronización de estados de citas con AgentBOX */

export async function syncAppointmentStatus(
  appointmentId: string,
  status: string,
  externalAgentBoxId?: string
) {
  if (!externalAgentBoxId) return

  // Placeholder de envío a AgentBOX
  console.log("Sync estado cita", appointmentId, status)
}
