/* IMPACTO DIRECTO DIGITAL S.L. - GBP Express */
/* places.ts - src/geo/ports/places.ts */
/* Puertos de integración para búsqueda y detalles de lugares */

export interface TextSearchCandidate {
  placeId: string
}

export interface IPlacesTextSearch {
  search(input: {
    lat: number
    lng: number
    query: string
    limit: number
  }): Promise<{ candidates: TextSearchCandidate[] }>
}

export interface PlaceDetails {
  placeId: string
  name?: string
  lat?: number
  lng?: number
  address?: string
}

export interface IPlacesDetails {
  getDetails(input: { placeId: string }): Promise<PlaceDetails>
}
