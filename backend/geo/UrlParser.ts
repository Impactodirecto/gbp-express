/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* UrlParser.ts - backend/geo/UrlParser.ts */
/* Parser de URLs de Google Maps: extrae latitud, longitud, zoom y calcula bounding box */

export interface ParsedUrlResult {
  lat: number
  lng: number
  zoom: number
  boundingBox: {
    north: number
    south: number
    east: number
    west: number
  }
}

export const UrlParser = {
  parse(url: string): ParsedUrlResult {
    const regex = /@(-?\d+\.\d+),(-?\d+\.\d+),(\d+)z/
    const match = url.match(regex)

    if (!match) {
      throw new Error("URL inválida: no contiene coordenadas @lat,lng,zoom")
    }

    const lat = parseFloat(match[1])
    const lng = parseFloat(match[2])
    const zoom = parseInt(match[3], 10)

    const boundingBox = this.calculateBoundingBox(lat, lng, zoom)

    return {
      lat,
      lng,
      zoom,
      boundingBox
    }
  },

  calculateBoundingBox(lat: number, lng: number, zoom: number) {
    // escala aproximada por zoom típico de Google Maps
    const scale = Math.pow(2, zoom)
    const degreesPerTile = 360 / scale

    // bounding box ~ área aproximada del bloque
    const halfLat = degreesPerTile * 2
    const halfLng = degreesPerTile * 2

    return {
      north: lat + halfLat,
      south: lat - halfLat,
      east: lng + halfLng,
      west: lng - halfLng
    }
  }
}
