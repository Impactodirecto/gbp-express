/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* ProvisionalBusinessService.ts - apps/web/src/services/ProvisionalBusinessService.ts */
/* Gestión de negocios provisionales pendientes de validación */

export interface ProvisionalBusiness {
  id: string
  agentId: string
  zoneId: string
  lat: number
  lng: number
  data: any
  status: "pending_validation"
  createdAt: string
}

export function saveProvisionalBusiness(business: ProvisionalBusiness) {
  const list = getProvisionalBusinesses()
  list.push(business)
  localStorage.setItem("provisionalBusinesses", JSON.stringify(list))
}

export function getProvisionalBusinesses(): ProvisionalBusiness[] {
  const raw = localStorage.getItem("provisionalBusinesses")
  return raw ? JSON.parse(raw) : []
}
