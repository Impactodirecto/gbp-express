/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* OpportunityRankingService.ts - src/services/OpportunityRankingService.ts */
/* Cálculo de ranking de negocios por nivel de oportunidad */

import { ZoneViewData } from "../types/ZoneViewTypes"

export interface RankedBusiness {
  score: number
  business: any
}

export function calculateOpportunityRanking(zone: ZoneViewData): RankedBusiness[] {
  const ranked = zone.businesses.map((b) => {
    let score = 0

    if (!b.website) score += 3
    if (!b.phone) score += 2
    if (b.status === "orphan") score += 5
    if (b.status === "unverified") score += 3
    if (b.categoryPriority) score += 2

    return {
      business: b,
      score
    }
  })

  return ranked.sort((a, b) => b.score - a.score)
}
