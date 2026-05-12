/* IMPACTO DIRECTO DIGITAL S.L. - GBP Express */
/* FakePlacesAdapterMediumLoad.ts */
/* Ruta: src/domain/geo/adapters/fake/FakePlacesAdapterMediumLoad.ts */
/* PASO 3 / PRUEBA 4 */

import {
  IPlacesTextSearch,
  IPlacesDetails,
  PlaceDetails
} from "../../ports/places"

export class FakePlacesAdapterMediumLoad
  implements IPlacesTextSearch, IPlacesDetails {

  async search(): Promise<{ candidates: { placeId: string }[] }> {
    const candidates = Array.from({ length: 30 }).map((_, i) => ({
      placeId: `p${i + 1}`
    }))

    return { candidates }
  }

  async getDetails(input: { placeId: string }): Promise<PlaceDetails> {
    const index = Number(input.placeId.replace("p", ""))

    return {
      placeId: input.placeId,
      name: `Negocio ${index}`,
      lat: 40.4167 + index * 0.0001,
      lng: -3.7035 - index * 0.0001,
      address: `Calle ${index}`
    }
  }
}
