/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* BusinessStatusService.ts - apps/web/src/services/BusinessStatusService.ts */
/* Gestión de estados básicos de negocio en movilidad */

export type FieldBusinessStatus =
  | "pending"
  | "visited"
  | "contacted"
  | "not_interested"

export interface BusinessStatusEntry {
  businessId: string
  agentId: string
  status: FieldBusinessStatus
  date: string
}

export function saveBusinessStatus(entry: BusinessStatusEntry) {
  const list = getBusinessStatuses()
  list.push(entry)
  localStorage.setItem("businessStatuses", JSON.stringify(list))
}

export function getBusinessStatuses(): BusinessStatusEntry[] {
  const raw = localStorage.getItem("businessStatuses")
  return raw ? JSON.parse(raw) : []
}

export function getStatusByBusiness(businessId: string): BusinessStatusEntry | null {
  return getBusinessStatuses().find((e) => e.businessId === businessId) || null
}
