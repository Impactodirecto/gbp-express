/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* zoneBuilderStore.ts - src/store/zoneBuilderStore.ts */
/* Store para gestionar zonas manuales del City Builder */

import { create } from "zustand"

export interface ManualZone {
  id: string
  name: string
  type: "point-zone" | "polygon-zone"
  coords: { lat: number; lng: number } | null
  polygon: Array<{ lat: number; lng: number }> | null
  createdAt: string
}

interface ZoneBuilderState {
  zones: ManualZone[]

  addZone: (zone: ManualZone) => void
  updateZone: (id: string, partial: Partial<ManualZone>) => void
  removeZone: (id: string) => void
  clearZones: () => void
}

export const useZoneBuilderStore = create<ZoneBuilderState>((set) => ({
  zones: [],

  addZone: (zone) =>
    set((state) => ({
      zones: [...state.zones, zone]
    })),

  updateZone: (id, partial) =>
    set((state) => ({
      zones: state.zones.map((z) =>
        z.id === id ? { ...z, ...partial } : z
      )
    })),

  removeZone: (id) =>
    set((state) => ({
      zones: state.zones.filter((z) => z.id !== id)
    })),

  clearZones: () => set({ zones: [] })
}))
