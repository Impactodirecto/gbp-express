/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express /
/ types.d.ts - src/types/types.d.ts /
/ Tipado base para entidades de GBP Express */

export interface Coordinates {
  lat: number
  lng: number
}

export interface BusinessItem {
  id: string
  name: string
  address: string
  coordinates: Coordinates
  rating?: number
}

export interface SearchOptions {
  query: string
  country: string
  category?: string
}
