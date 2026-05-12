/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* GbpPlacesClient.ts - src/map/services/GbpPlacesClient.ts */
/* Búsqueda + detalles con Places API v1 (searchText + get place) y fallbacks */

export type PlaceDetails = {
  place_id?: string
  name?: string
  formatted_address?: string
  formatted_phone_number?: string
  website?: string
  url?: string
  rating?: number
  user_ratings_total?: number
  opening_hours?: { weekday_text: string[] }
  photos?: Array<{ photo_reference?: string }>
}

/* --------- helpers mapeo --------- */
function mapV1ToDetails(json: any, fallbackId: string): PlaceDetails {
  return {
    place_id: json.id ?? fallbackId,
    name: json.displayName?.text ?? undefined,
    formatted_address: json.formattedAddress ?? undefined,
    formatted_phone_number: json.internationalPhoneNumber ?? undefined,
    website: json.websiteUri ?? undefined,
    url: json.googleMapsUri ?? undefined,
    rating: typeof json.rating === "number" ? json.rating : undefined,
    user_ratings_total:
      typeof json.userRatingCount === "number" ? json.userRatingCount : undefined,
    opening_hours: {
      weekday_text: Array.isArray(json.openingHours?.weekdayDescriptions)
        ? json.openingHours.weekdayDescriptions
        : [],
    },
    photos: [],
  }
}

/* --------- v1: details por id --------- */
async function fetchPlacesV1(placeId: string): Promise<PlaceDetails | null> {
  try {
    const apiKey = import.meta.env.VITE_GOOGLE_PLACES_API_KEY
    if (!apiKey) return null

    const fieldMask = [
      "id",
      "displayName",
      "formattedAddress",
      "internationalPhoneNumber",
      "websiteUri",
      "googleMapsUri",
      "rating",
      "userRatingCount",
      "openingHours.weekdayDescriptions",
    ].join(",")

    const resp = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=es`,
      {
        method: "GET",
        headers: {
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask": fieldMask,
        },
      }
    )

    if (!resp.ok) return null
    const json = await resp.json()
    return mapV1ToDetails(json, placeId)
  } catch {
    return null
  }
}

/* --------- v1: searchText cerca de un punto --------- */
export async function searchPlaceIdV1(
  textQuery: string,
  lat: number,
  lng: number,
  radiusMeters = 2000
): Promise<string | null> {
  try {
    const apiKey = import.meta.env.VITE_GOOGLE_PLACES_API_KEY
    if (!apiKey) return null

    const body = {
      textQuery,
      languageCode: "es",
      locationBias: {
        circle: {
          center: { latitude: lat, longitude: lng },
          radius: radiusMeters,
        },
      },
      maxResultCount: 1,
    }

    const fieldMask = "places.id"

    const resp = await fetch("https://places.googleapis.com/v1/places:searchText", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask": fieldMask,
      },
      body: JSON.stringify(body),
    })

    if (!resp.ok) return null
    const json = await resp.json()
    const id = json?.places?.[0]?.id || null
    return id
  } catch {
    return null
  }
}

/* --------- público: obtener detalles robusto --------- */
export async function getPlaceDetails(placeId: string): Promise<PlaceDetails | null> {
  // v1 HTTP
  const v1 = await fetchPlacesV1(placeId)
  if (v1) return v1

  // Fallback JS Place.fetchFields
  try {
    const g: any = (window as any)?.google
    const places = g?.maps?.places
    if (places?.Place) {
      const place = new places.Place({ id: placeId, requestedLanguage: "es" })
      const res = await place.fetchFields({
        fields: [
          "id",
          "displayName",
          "formattedAddress",
          "internationalPhoneNumber",
          "websiteUri",
          "googleMapsUri",
          "rating",
          "userRatingCount",
          "openingHours",
        ],
      })
      if (res) {
        return {
          place_id: res.id ?? placeId,
          name: res.displayName?.text ?? undefined,
          formatted_address: res.formattedAddress ?? undefined,
          formatted_phone_number: res.internationalPhoneNumber ?? undefined,
          website: res.websiteUri ?? undefined,
          url: res.googleMapsUri ?? undefined,
          rating: typeof res.rating === "number" ? res.rating : undefined,
          user_ratings_total:
            typeof res.userRatingCount === "number" ? res.userRatingCount : undefined,
          opening_hours: {
            weekday_text: Array.isArray(res.openingHours?.weekdayDescriptions)
              ? res.openingHours.weekdayDescriptions
              : [],
          },
          photos: [],
        }
      }
    }
  } catch {}

  // Fallback clásico si estuviera disponible
  try {
    const g: any = (window as any)?.google
    const holder: HTMLElement | null = (window as any).__GBP_MAP__ || null
    if (g?.maps?.places?.PlacesService && holder) {
      const svc = new g.maps.places.PlacesService(holder)
      const details: any = await new Promise((resolve) => {
        svc.getDetails(
          {
            placeId,
            fields: [
              "place_id",
              "name",
              "formatted_address",
              "formatted_phone_number",
              "website",
              "url",
              "rating",
              "user_ratings_total",
              "opening_hours",
              "photos",
            ],
          },
          (res: any, status: any) => {
            if (status === g.maps.places.PlacesServiceStatus.OK && res) resolve(res)
            else resolve(null)
          }
        )
      })
      if (details) {
        return {
          place_id: details.place_id,
          name: details.name,
          formatted_address: details.formatted_address,
          formatted_phone_number: details.formatted_phone_number,
          website: details.website,
          url: details.url,
          rating: details.rating,
          user_ratings_total: details.user_ratings_total,
          opening_hours: { weekday_text: details.opening_hours?.weekday_text ?? [] },
          photos:
            Array.isArray(details.photos) && details.photos.length
              ? [{ photo_reference: details.photos[0].photo_reference }]
              : [],
        }
      }
    }
  } catch {}
  return null
}
