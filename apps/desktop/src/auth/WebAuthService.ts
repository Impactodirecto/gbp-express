/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* WebAuthService.ts - apps/web/src/auth/WebAuthService.ts */
/* Servicio de autenticación para Portal Web de Agentes */

interface WebLoginResponse {
  token: string
  agentId: string
}

export async function loginAgent(
  username: string,
  password: string
): Promise<WebLoginResponse | null> {
  if (!username || !password) return null

  return {
    token: "mock-web-token",
    agentId: "agent-001"
  }
}

export function logoutAgent() {
  localStorage.removeItem("webAuthToken")
  localStorage.removeItem("agentId")
}

export function saveWebSession(token: string, agentId: string) {
  localStorage.setItem("webAuthToken", token)
  localStorage.setItem("agentId", agentId)
}

export function isWebAuthenticated(): boolean {
  return !!localStorage.getItem("webAuthToken")
}
