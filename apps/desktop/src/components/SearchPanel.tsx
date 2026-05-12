/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* SearchPanel.tsx - src/components/SearchPanel.tsx */
/* Panel simple para lanzar búsquedas y actualizar el mapa con resultados */

import { useState } from "react"
import { searchBusinesses } from "../api/SearchService"
import { useMap } from "../context/MapContext"

export default function SearchPanel() {
  const { setItems } = useMap()
  const [query, setQuery] = useState("")

  async function handleSearch() {
    const results = await searchBusinesses({
      query,
      country: "ES"
    })
    setItems(results)
  }

  return (
    <div style={{ padding: "1rem", borderBottom: "1px solid #ddd" }}>
      <input
        style={{ width: "60%", marginRight: "1rem" }}
        placeholder="Buscar por nombre o categoría"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={handleSearch}>Buscar</button>
    </div>
  )
}
