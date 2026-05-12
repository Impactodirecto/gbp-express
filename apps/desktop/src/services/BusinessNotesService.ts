/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* BusinessNotesService.ts - src/services/BusinessNotesService.ts */
/* Gestión básica de notas rápidas y estados de negocio */

export type BusinessStatus = "pending" | "visited" | "contacted" | "not_interested"

export interface BusinessNote {
  businessId: string
  agentId: string
  note: string
  status: BusinessStatus
  date: string
}

export function saveBusinessNote(note: BusinessNote) {
  const existing = getBusinessNotes()
  existing.push(note)
  localStorage.setItem("businessNotes", JSON.stringify(existing))
}

export function getBusinessNotes(): BusinessNote[] {
  const raw = localStorage.getItem("businessNotes")
  return raw ? JSON.parse(raw) : []
}

export function getNotesByBusiness(businessId: string): BusinessNote[] {
  return getBusinessNotes().filter((n) => n.businessId === businessId)
}
