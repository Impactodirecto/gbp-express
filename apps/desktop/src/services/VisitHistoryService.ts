/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* VisitHistoryService.ts - apps/web/src/services/VisitHistoryService.ts */
/* Registro e historial de visitas de agentes */

export interface VisitEntry {
  businessId: string
  agentId: string
  result: "visited" | "no_answer" | "appointment_set" | "rejected"
  note?: string
  visitedAt: string
}

export function addVisit(entry: VisitEntry) {
  const visits = getVisits()
  visits.push(entry)
  localStorage.setItem("visitHistory", JSON.stringify(visits))
}

export function getVisits(): VisitEntry[] {
  const raw = localStorage.getItem("visitHistory")
  return raw ? JSON.parse(raw) : []
}

export function getVisitsByBusiness(businessId: string): VisitEntry[] {
  return getVisits().filter((v) => v.businessId === businessId)
}
