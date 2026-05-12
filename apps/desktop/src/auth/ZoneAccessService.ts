/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* ZoneAccessService.ts - src/auth/ZoneAccessService.ts */
/* Control de acceso a datos por zona asignada */

import { UserRole } from "./RoleService"

export function getAssignedZoneId(): string | null {
  return localStorage.getItem("assignedZoneId")
}

export function setAssignedZoneId(zoneId: string) {
  localStorage.setItem("assignedZoneId", zoneId)
}

export function canAccessZone(zoneId: string, role: UserRole): boolean {
  if (role === "admin" || role === "supervisor") return true
  return getAssignedZoneId() === zoneId
}
