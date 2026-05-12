/* IMPACTO DIRECTO DIGITAL S.L. - GBP Express */
/* CityInventoryView.tsx */
/* Ruta: src/screens/CityInventoryView.tsx */
/* MÓDULO 1 / FASE 2 / PASO 2 / PRUEBA 3 */

import React, { useEffect, useMemo, useState } from "react"
import { buildBusinessIndex } from "../domain/geo/index/BusinessIndexEngine"
import { deduplicateBusinessIndex } from "../domain/geo/index/BusinessIndexDeduplicator"
import { sortBusinessIndex } from "../domain/geo/index/BusinessIndexSorter"

const STORAGE_KEY = "gbp_city_inventory_state_v1"

const cityDemo = {
  id: "city-1",
  name: "Ciudad Demo",
  blocks: [
    {
      id: "block-1",
      name: "Centro",
      businesses: [{ id: "b2" }, { id: "b1" }]
    },
    {
      id: "block-2",
      name: "Norte",
      businesses: [{ id: "b3" }]
    }
  ]
}

type PersistedState = {
  query: string
  blockFilter: string
  selectedId: string | null
}

export default function CityInventoryView() {
  const rawIndex = buildBusinessIndex(cityDemo)
  const deduped = deduplicateBusinessIndex(rawIndex)
  const sorted = sortBusinessIndex(deduped.index)

  const [query, setQuery] = useState("")
  const [blockFilter, setBlockFilter] = useState<string>("")
  const [selectedId, setSelectedId] = useState<string | null>(null)

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      const parsed = JSON.parse(stored) as PersistedState
      setQuery(parsed.query ?? "")
      setBlockFilter(parsed.blockFilter ?? "")
      setSelectedId(parsed.selectedId ?? null)
    }
  }, [])

  useEffect(() => {
    const payload: PersistedState = {
      query,
      blockFilter,
      selectedId
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
  }, [query, blockFilter, selectedId])

  const blocks = useMemo(
    () => Array.from(new Set(sorted.map(i => i.blockName))),
    [sorted]
  )

  const filtered = useMemo(() => {
    return sorted.filter(item => {
      const q =
        query.trim() === "" ||
        item.businessId.toLowerCase().includes(query.toLowerCase())

      const b =
        blockFilter === "" || item.blockName === blockFilter

      return q && b
    })
  }, [sorted, query, blockFilter])

  const selected =
    filtered.find(i => i.businessId === selectedId) || null

  return (
    <div style={{ padding: 24 }}>
      <h2>Inventario General — {cityDemo.name}</h2>

      <div style={{ marginBottom: 12 }}>
        <input
          placeholder="Buscar por ID de negocio"
          value={query}
          onChange={e => setQuery(e.target.value)}
        />

        <select
          value={blockFilter}
          onChange={e => setBlockFilter(e.target.value)}
          style={{ marginLeft: 8 }}
        >
          <option value="">Todos los bloques</option>
          {blocks.map(b => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>

      <div>Total visibles: {filtered.length}</div>

      <table style={{ marginTop: 12, width: "100%" }}>
        <thead>
          <tr>
            <th align="left">Negocio</th>
            <th align="left">Bloque</th>
            <th align="left">Ciudad</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(item => (
            <tr
              key={item.businessId}
              onClick={() => setSelectedId(item.businessId)}
              style={{
                cursor: "pointer",
                fontWeight:
                  selectedId === item.businessId ? "bold" : "normal"
              }}
            >
              <td>{item.businessId}</td>
              <td>{item.blockName}</td>
              <td>{item.cityName}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {selected && (
        <div style={{ marginTop: 16 }}>
          <h3>Detalle</h3>
          <div>ID: {selected.businessId}</div>
          <div>Bloque: {selected.blockName}</div>
          <div>Ciudad: {selected.cityName}</div>
        </div>
      )}
    </div>
  )
}
