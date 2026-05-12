/* IMPACTO DIRECTO DIGITAL S.L. - GBP Express */
/* TestAgentRecommenderView.tsx */
/* Ruta: src/screens/TestAgentRecommenderView.tsx */
/* MÓDULO 1 / FASE 3 / PASO 1 / PRUEBA 3 */

import { recommendAgents } from "../domain/agents/AgentRecommender"

const SCENARIOS = [
  { label: "Inventario pequeño", totalBusinesses: 10 },
  { label: "Inventario medio", totalBusinesses: 73 },
  { label: "Inventario grande", totalBusinesses: 140 }
]

const CAPACITY_PER_AGENT = 25

export default function TestAgentRecommenderView() {
  return (
    <div style={{ padding: 24 }}>
      <h2>Escalabilidad de recomendación de agentes</h2>

      {SCENARIOS.map((scenario, index) => {
        const result = recommendAgents(
          { totalBusinesses: scenario.totalBusinesses },
          CAPACITY_PER_AGENT
        )

        return (
          <div key={index} style={{ marginBottom: 24 }}>
            <h3>{scenario.label}</h3>

            <div>Total negocios: {scenario.totalBusinesses}</div>
            <div>Agentes recomendados: {result.recommendedAgents}</div>

            <ul>
              {result.loads.map(load => (
                <li key={load.agentId}>
                  Agente {load.agentId}:{" "}
                  {load.assignedBusinesses} negocios
                </li>
              ))}
            </ul>
          </div>
        )
      })}
    </div>
  )
}
