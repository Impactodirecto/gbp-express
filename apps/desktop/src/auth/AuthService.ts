/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* AuthService.ts - src/auth/AuthService.ts */
/* Servicio básico de autenticación para Portal Web de Agentes */

interface LoginResponse {
  token: string
  userId: string
}

export async function login(username: string, password: string): Promise<LoginResponse | null> {
  if (!username || !password) return null

  // Placeholder de validación (backend real se conecta después)
  return {
    token: "mock-token",
    userId: "user-001"
  }
}

export function logout() {
  localStorage.removeItem("authToken")
  localStorage.removeItem("userId")
}

export function saveSession(token: string, userId: string) {
  localStorage.setItem("authToken", token)
  localStorage.setItem("userId", userId)
}

export function isAuthenticated(): boolean {
  return !!localStorage.getItem("authToken")
}
