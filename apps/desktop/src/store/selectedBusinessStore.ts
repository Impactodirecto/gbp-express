/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* selectedBusinessStore.ts - src/store/selectedBusinessStore.ts */
/* Store global para la gestión del negocio seleccionado y la ficha técnica */

import { create } from "zustand"

interface SelectedBusinessState {
  business: any | null
  isOpen: boolean
  openBusiness: (business: any) => void
  closeBusiness: () => void
}

export const useSelectedBusinessStore = create<SelectedBusinessState>((set) => ({
  business: null,
  isOpen: false,

  openBusiness: (business) =>
    set({
      business,
      isOpen: true
    }),

  closeBusiness: () =>
    set({
      business: null,
      isOpen: false
    })
}))
