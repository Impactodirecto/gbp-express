import { create } from "zustand";

export interface ResultItem {
  id?: string;
  name?: string;
  address?: string;
  phone?: string;
  website?: string;
  rating?: number;
  reviews?: number;
  lat?: number;
  lng?: number;
}

interface ResultsState {
  results: ResultItem[];
  setResults: (data: ResultItem[]) => void;
  addResult: (item: ResultItem) => void;
}

export const useResultsStore = create<ResultsState>((set) => ({
  results: [],

  setResults: (data: ResultItem[]) => set(() => ({ results: data })),

  addResult: (item: ResultItem) =>
    set((state) => ({
      results: [...state.results, item],
    })),
}));
