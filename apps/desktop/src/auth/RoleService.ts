/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* RoleService.ts - src/auth/RoleService.ts */
/* Gestión básica de roles para control de acceso */

export type UserRole = "agent" | "supervisor" | "admin"

export function getUserRole(): UserRole {
  return (localStorage.getItem("userRole") as UserRole) || "agent"
}

export function setUserRole(role: UserRole) {
  localStorage.setItem("userRole", role)
}

export function hasRole(required: UserRole): boolean {
  const current = getUserRole()
  if (current === "admin") return true
  return current === required
}
