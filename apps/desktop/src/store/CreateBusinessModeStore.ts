/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* CreateBusinessModeStore.ts - apps/web/src/store/CreateBusinessModeStore.ts */
/* Estado global para el modo de creación de nuevos negocios */

import { create } from "zustand"

interface CreateBusinessModeState {
  enabled: boolean
  enable: () => void
  disable: () => void
}

export const useCreateBusinessModeStore = create<CreateBusinessModeState>((set) => ({
  enabled: false,
  enable: () => set({ enabled: true }),
  disable: () => set({ enabled: false })
}))
