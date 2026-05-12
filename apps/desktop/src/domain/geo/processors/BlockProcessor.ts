/* IMPACTO DIRECTO DIGITAL S.L. - GBP Express */
/* BlockProcessor.ts */
/* Ruta: src/domain/geo/processors/BlockProcessor.ts */
/* PASO 4 — Deduplicación avanzada */

import { parseGoogleMapsUrl } from "../../url/parseGoogleMapsUrl"
import { buildDedupeKey } from "../utils/dedupeBusiness"
import { IPlacesTextSearch, IPlacesDetails } from "../ports/places"

export class BlockProcessor {
  constructor(
    private textSearch: IPlacesTextSearch,
    private details: IPlacesDetails
  ) {}

  async run(input: { url: string; query: string; limit: number }) {
    const seen = new Set<string>() // RESET POR EJECUCIÓN

    const parsed = parseGoogleMapsUrl(input.url)

    if (parsed.status !== "ok") {
      return {
        status: parsed.status,
        seed: {},
        counts: {
          candidates: 0,
          detailsFetched: 0,
          businessesUpserted: 0,
          duplicatesSkipped: 0
        },
        errors: [],
        businesses: []
      }
    }

    const { lat, lng } = parsed
    const errors: any[] = []
    const businesses: any[] = []
    let duplicatesSkipped = 0

    const searchResult = await this.textSearch.search({
      lat,
      lng,
      query: input.query,
      limit: input.limit
    })

    for (const c of searchResult.candidates) {
      try {
        const d = await this.details.getDetails({ placeId: c.placeId })

        const key = buildDedupeKey({
          placeId: d.placeId,
          name: d.name,
          lat: d.lat,
          lng: d.lng
        })

        if (seen.has(key)) {
          duplicatesSkipped++
          continue
        }

        seen.add(key)

        businesses.push({
          id: d.placeId,
          name: d.name,
          lat: d.lat,
          lng: d.lng,
          address: d.address
        })
      } catch (e: any) {
        errors.push({
          stage: "details",
          code: e.message,
          placeId: c.placeId
        })
      }
    }

    return {
      status: errors.length > 0 ? "partial" : "ok",
      seed: { lat, lng },
      counts: {
        candidates: searchResult.candidates.length,
        detailsFetched: businesses.length,
        businessesUpserted: businesses.length,
        duplicatesSkipped
      },
      errors,
      businesses
    }
  }
}
