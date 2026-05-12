/* IMPACTO DIRECTO DIGITAL S.L. - GBP Express */
/* CityBlocksView.tsx */
/* Ruta: src/screens/CityBlocksView.tsx */
/* PASO 4 / PRUEBA 3 — Persistencia y recarga */

import React, { useEffect, useState } from "react"

type Block = {
  id: string
  name: string
  businessesCount: number
}

type City = {
  id: string
  name: string
  blocks: Block[]
}

const STORAGE_KEY = "gbp_city_blocks_demo"

const defaultCity: City = {
  id: "city-1",
  name: "Ciudad Demo",
  blocks: [
    { id: "block-1", name: "Bloque Centro", businessesCount: 12 },
    { id: "block-2", name: "Bloque Norte", businessesCount: 8 },
    { id: "block-3", name: "Bloque Sur", businessesCount: 15 }
  ]
}

export default function CityBlocksView() {
  const [city, setCity] = useState<City | null>(null)
  const [selectedBlockId, setSelectedBlockId] = useState<string | null>(null)

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      setCity(JSON.parse(stored))
    } else {
      setCity(defaultCity)
    }
  }, [])

  useEffect(() => {
    if (city) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(city))
    }
  }, [city])

  function refresh() {
    setCity(defaultCity)
    setSelectedBlockId(null)
  }

  if (!city) return null

  const selectedBlock =
    city.blocks.find(b => b.id === selectedBlockId) || null

  return (
    <div style={{ padding: 24 }}>
      <h2>{city.name}</h2>

      <button onClick={refresh}>Refrescar</button>

      <ul>
        {city.blocks.map(block => (
          <li
            key={block.id}
            onClick={() => setSelectedBlockId(block.id)}
            style={{
              cursor: "pointer",
              fontWeight:
                selectedBlockId === block.id ? "bold" : "normal"
            }}
          >
            {block.name} ({block.businessesCount} negocios)
          </li>
        ))}
      </ul>

      {selectedBlock && (
        <div style={{ marginTop: 16 }}>
          <h3>Detalle del bloque</h3>
          <div>ID: {selectedBlock.id}</div>
          <div>Nombre: {selectedBlock.name}</div>
          <div>Negocios: {selectedBlock.businessesCount}</div>
        </div>
      )}
    </div>
  )
}
