/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* MapSettingsContext.tsx - src/context/MapSettingsContext.tsx */

import { createContext, useContext, useState, ReactNode } from "react"

type MapSettings = {
  hideGooglePopups: boolean
  setHideGooglePopups: (v: boolean) => void
}

const Context = createContext<MapSettings | null>(null)

export function MapSettingsProvider({ children }: { children: ReactNode }) {
  const [hideGooglePopups, setHideGooglePopups] = useState(false)

  return (
    <Context.Provider value={{ hideGooglePopups, setHideGooglePopups }}>
      {children}
    </Context.Provider>
  )
}

export function useMapSettings() {
  const ctx = useContext(Context)
  if (!ctx) throw new Error("useMapSettings must be used inside MapSettingsProvider")
  return ctx
}
