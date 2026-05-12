/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* zoneViewStore.ts - src/store/zoneViewStore.ts */
/* Estado centralizado de la zona activa para la vista profesional del agente */

import { create } from "zustand"
import { ZoneViewData } from "../types/ZoneViewTypes"

interface ZoneViewState {
  zoneId: string | null
  zoneData: ZoneViewData | null
  loading: boolean
  error: string | null

  setZoneId: (zoneId: string) => void
  setZoneData: (data: ZoneViewData) => void
  setLoading: (v: boolean) => void
  setError: (msg: string | null) => void
  reset: () => void
}

export const useZoneViewStore = create<ZoneViewState>((set) => ({
  zoneId: null,
  zoneData: null,
  loading: false,
  error: null,

  setZoneId: (zoneId) => set({ zoneId }),
  setZoneData: (zoneData) => set({ zoneData }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),

  reset: () =>
    set({
      zoneId: null,
      zoneData: null,
      loading: false,
      error: null
    })
}))
