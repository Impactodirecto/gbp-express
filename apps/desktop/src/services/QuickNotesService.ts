/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* QuickNotesService.ts - apps/web/src/services/QuickNotesService.ts */
/* Gestión de notas rápidas para agentes en movilidad */

export interface QuickNote {
  businessId: string
  agentId: string
  note: string
  createdAt: string
}

export function addQuickNote(note: QuickNote) {
  const notes = getQuickNotes()
  notes.push(note)
  localStorage.setItem("quickNotes", JSON.stringify(notes))
}

export function getQuickNotes(): QuickNote[] {
  const raw = localStorage.getItem("quickNotes")
  return raw ? JSON.parse(raw) : []
}

export function getNotesByBusiness(businessId: string): QuickNote[] {
  return getQuickNotes().filter((n) => n.businessId === businessId)
}
