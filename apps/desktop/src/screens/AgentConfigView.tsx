/* IMPACTO DIRECTO DIGITAL S.L. - GBP Express */
/* AgentConfigView.tsx */
/* Ruta: src/screens/AgentConfigView.tsx */
/* MÓDULO 1 / FASE 3 / PASO 2 / PRUEBA 3 */

import { useEffect, useState } from "react"
import { recommendAgents } from "../domain/agents/AgentRecommender"

const cityStatsDemo = {
  totalBusinesses: 73
}

const STORAGE_KEY = "agentConfig.capacityPerAgent"

export default function AgentConfigView() {
  const [capacityPerAgent, setCapacityPerAgent] = useState(25)

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      setCapacityPerAgent(Number(saved))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      String(capacityPerAgent)
    )
  }, [capacityPerAgent])

  const result = recommendAgents(
    cityStatsDemo,
    capacityPerAgent
  )

  return (
    <div style={{ padding: 24 }}>
      <h2>Configuración de Agentes — Ciudad Demo</h2>

      <div>Total negocios: {cityStatsDemo.totalBusinesses}</div>

      <div style={{ marginTop: 12 }}>
        <label>
          Capacidad por agente:&nbsp;
          <input
            type="number"
            min={1}
            value={capacityPerAgent}
            onChange={e =>
              setCapacityPerAgent(Number(e.target.value))
            }
            style={{ width: 80 }}
          />
        </label>
      </div>

      <div style={{ marginTop: 8 }}>
        Agentes recomendados: {result.recommendedAgents}
      </div>

      <table
        style={{
          marginTop: 16,
          borderCollapse: "collapse",
          width: "100%"
        }}
      >
        <thead>
          <tr>
            <th style={{ borderBottom: "1px solid #ccc", textAlign: "left" }}>
              Agente
            </th>
            <th style={{ borderBottom: "1px solid #ccc", textAlign: "left" }}>
              Negocios asignados
            </th>
          </tr>
        </thead>
        <tbody>
          {result.loads.map(load => (
            <tr key={load.agentId}>
              <td style={{ padding: "6px 0" }}>
                Agente {load.agentId}
              </td>
              <td style={{ padding: "6px 0" }}>
                {load.assignedBusinesses}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
