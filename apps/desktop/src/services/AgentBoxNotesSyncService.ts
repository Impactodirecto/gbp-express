/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* AgentBoxNotesSyncService.ts - apps/web/src/services/AgentBoxNotesSyncService.ts */
/* Sincronización de notas post-visita con AgentBOX */

export async function syncPostVisitNotes(
  appointmentId: string,
  notes: string,
  externalAgentBoxId?: string
) {
  if (!externalAgentBoxId) return

  // Placeholder de envío a AgentBOX
  console.log("Sync notas post-visita", appointmentId, notes)
}
