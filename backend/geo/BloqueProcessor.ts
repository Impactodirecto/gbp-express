/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* BloqueProcessor.ts - backend/geo/BloqueProcessor.ts */
/* Motor de procesamiento de bloques: consulta a Google Places y guarda negocios */

import { BloqueStore } from "./BloqueStore"
import { NegocioStore } from "./NegocioStore"
import { FlagsNegocio } from "./types"
import { ParsedUrlResult } from "./UrlParser"

const GOOGLE_API_KEY = process.env.GOOGLE_MAPS_API_KEY
const SEARCH_ENDPOINT = "https://maps.googleapis.com/maps/api/place/nearbysearch/json"
const DETAILS_ENDPOINT = "https://maps.googleapis.com/maps/api/place/details/json"

if (!GOOGLE_API_KEY) {
  throw new Error("Falta GOOGLE_MAPS_API_KEY en variables de entorno")
}

export const BloqueProcessor = {
  async processBloque(idBloque: string) {
    const bloque = BloqueStore.getBloque(idBloque)
    if (!bloque) throw new Error("Bloque no encontrado")

    BloqueStore.updateBloque(idBloque, { estado: "procesando" })

    // 1. Nearby Search inicial
    const urlSearch =
      `${SEARCH_ENDPOINT}?location=${bloque.lat},${bloque.lng}&radius=1200&type=establishment&key=${GOOGLE_API_KEY}`

    const response = await fetch(urlSearch)
    const data = await response.json()

    if (!data.results) {
      throw new Error("Respuesta inválida de Google Places")
    }

    let totalGuardados = 0

    for (const item of data.results) {
      const placeId = item.place_id
      if (!placeId) continue

      const details = await this.fetchDetails(placeId)
      if (!details) continue

      const flags: FlagsNegocio = {
        huerfana: !details.user_ratings_total || details.user_ratings_total === 0,
        sinTelefono: !details.formatted_phone_number,
        sinWeb: !details.website,
        sinHorario: !details.opening_hours
      }

      NegocioStore.addNegocio({
        idBloque,
        placeId,
        nombre: details.name || "Sin nombre",
        lat: details.geometry?.location?.lat || bloque.lat,
        lng: details.geometry?.location?.lng || bloque.lng,
        direccion: details.formatted_address || "Dirección desconocida",
        telefono: details.formatted_phone_number || null,
        web: details.website || null,
        rating: details.rating || null,
        totalReviews: details.user_ratings_total || null,
        flags
      })

      totalGuardados++
    }

    BloqueStore.updateBloque(idBloque, {
      estado: "completo",
      totalNegocios: totalGuardados
    })

    return totalGuardados
  },

  async fetchDetails(placeId: string) {
    const url = `${DETAILS_ENDPOINT}?place_id=${placeId}&key=${GOOGLE_API_KEY}&fields=name,formatted_address,formatted_phone_number,geometry,website,opening_hours,rating,user_ratings_total`
    const res = await fetch(url)
    const json = await res.json()

    if (!json.result) return null
    return json.result
  }
}
