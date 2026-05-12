/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* MapContext.tsx - src/context/MapContext.tsx */
/* Contexto global para estado central del mapa GBP Express */

import { createContext, useContext, useState } from "react"
import type { BusinessItem } from "../types/types"

interface MapState {
  items: BusinessItem[]
  setItems: (items: BusinessItem[]) => void
  selected?: BusinessItem
  setSelected: (b: BusinessItem | undefined) => void
}

const Ctx = createContext<MapState | null>(null)

export function MapProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<BusinessItem[]>([])
  const [selected, setSelected] = useState<BusinessItem | undefined>(undefined)

  return (
    <Ctx.Provider value={{ items, setItems, selected, setSelected }}>
      {children}
    </Ctx.Provider>
  )
}

export function useMap() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error("MapContext missing")
  return ctx
}
