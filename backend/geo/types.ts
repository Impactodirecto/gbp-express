/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* types.ts - backend/geo/types.ts */
/* Interfaces base del motor GEO: Ciudad, Bloque, Negocio y flags */

export interface FlagsNegocio {
  huerfana: boolean
  sinTelefono: boolean
  sinWeb: boolean
  sinHorario: boolean
}

export interface Ciudad {
  idCiudad: string
  nombre: string
  totalBloques: number
  bloquesProcesados: number
  totalNegocios: number
  densidadGlobal: number
  fechaCreacion: string
}

export interface Bloque {
  idBloque: string
  idCiudad: string
  urlOriginal: string
  lat: number
  lng: number
  zoom: number
  boundingBox: {
    north: number
    south: number
    east: number
    west: number
  }
  estado: "pendiente" | "procesando" | "completo"
  totalNegocios: number
}

export interface Negocio {
  idNegocio: string
  idBloque: string
  placeId: string
  nombre: string
  lat: number
  lng: number
  direccion: string
  telefono: string | null
  web: string | null
  rating: number | null
  totalReviews: number | null
  flags: FlagsNegocio
}
