/* IMPACTO DIRECTO DIGITAL S.L. - GBP Express */
/* AgentRecommender.ts */
/* Ruta: src/domain/agents/AgentRecommender.ts */
/* MÓDULO 1 / FASE 3 / PASO 1 */

export type CityInventoryStats = {
  totalBusinesses: number
}

export type AgentLoad = {
  agentId: number
  assignedBusinesses: number
}

export type AgentRecommendation = {
  recommendedAgents: number
  capacityPerAgent: number
  loads: AgentLoad[]
}

export function recommendAgents(
  stats: CityInventoryStats,
  capacityPerAgent: number
): AgentRecommendation {
  if (capacityPerAgent <= 0) {
    throw new Error("capacityPerAgent must be greater than 0")
  }

  const recommendedAgents = Math.max(
    1,
    Math.ceil(stats.totalBusinesses / capacityPerAgent)
  )

  const baseLoad = Math.floor(
    stats.totalBusinesses / recommendedAgents
  )
  const remainder =
    stats.totalBusinesses % recommendedAgents

  const loads: AgentLoad[] = []

  for (let i = 0; i < recommendedAgents; i++) {
    loads.push({
      agentId: i + 1,
      assignedBusinesses:
        baseLoad + (i < remainder ? 1 : 0)
    })
  }

  return {
    recommendedAgents,
    capacityPerAgent,
    loads
  }
}
