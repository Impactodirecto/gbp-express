/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* parseGoogleMapsUrl.ts - src/domain/url/parseGoogleMapsUrl.ts */
/* PASO 2 / PRUEBA 1 - Parser de URL Google Maps */

export type ParseStatus =
  | "ok"
  | "no_coords"
  | "invalid"

export interface ParsedMapUrl {
  originalUrl: string
  lat: number | null
  lng: number | null
  status: ParseStatus
}

export function parseGoogleMapsUrl(url: string): ParsedMapUrl {
  try {
    const decoded = decodeURIComponent(url)

    // Patrón habitual: @lat,lng,zoom
    const match = decoded.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/)

    if (match) {
      return {
        originalUrl: url,
        lat: parseFloat(match[1]),
        lng: parseFloat(match[2]),
        status: "ok"
      }
    }

    return {
      originalUrl: url,
      lat: null,
      lng: null,
      status: "no_coords"
    }
  } catch {
    return {
      originalUrl: url,
      lat: null,
      lng: null,
      status: "invalid"
    }
  }
}
