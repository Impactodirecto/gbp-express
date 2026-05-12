/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* PriorityService.ts - apps/web/src/services/PriorityService.ts */
/* Gestión de prioridades de negocio para agentes */

export type PriorityLevel = "high" | "medium" | "low"

export interface BusinessPriority {
  businessId: string
  agentId: string
  priority: PriorityLevel
  updatedAt: string
}

export function setPriority(entry: BusinessPriority) {
  const list = getPriorities()
  const filtered = list.filter(
    (p) => !(p.businessId === entry.businessId && p.agentId === entry.agentId)
  )
  filtered.push(entry)
  localStorage.setItem("businessPriorities", JSON.stringify(filtered))
}

export function getPriorities(): BusinessPriority[] {
  const raw = localStorage.getItem("businessPriorities")
  return raw ? JSON.parse(raw) : []
}

export function getPriorityByBusiness(businessId: string): BusinessPriority | null {
  return getPriorities().find((p) => p.businessId === businessId) || null
}
