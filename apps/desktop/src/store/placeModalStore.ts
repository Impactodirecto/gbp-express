import { create } from "zustand";

interface ModalState {
  isOpen: boolean;
  placeId: string | null;
  open: (id: string) => void;
  close: () => void;
}

export const usePlaceModalStore = create<ModalState>((set) => ({
  isOpen: false,
  placeId: null,

  open: (id: string) =>
    set({
      isOpen: true,
      placeId: id,
    }),

  close: () =>
    set({
      isOpen: false,
      placeId: null,
    }),
}));
