/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* ZoneViewTypes.ts - src/types/ZoneViewTypes.ts */
/* Tipos utilizados en la vista profesional de zonas para agentes */

export interface ZonePolygon {
  id: string
  coordinates: [number, number][] // Lista de puntos [lat, lng]
}

export type BusinessStatus =
  | "ok"
  | "incompleto"
  | "sin_web"
  | "sin_telefono"
  | "huérfana"
  | "critica"
  | "especial"

export interface ZoneBusiness {
  id: string
  name: string
  category: string
  lat: number
  lng: number
  status: BusinessStatus
  internalCode: string
}

export interface ZoneViewData {
  zoneId: string
  polygon: ZonePolygon | null
  businesses: ZoneBusiness[]
  totalBusinesses: number
}
