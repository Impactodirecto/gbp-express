/* IMPACTO DIRECTO DIGITAL S.L. - GBP Express */
/* FakePlacesAdapterWithErrors.ts */
/* PASO 3 / PRUEBA 2 */

import {
  IPlacesTextSearch,
  IPlacesDetails,
  PlaceDetails
} from "../../ports/places"

export class FakePlacesAdapterWithErrors
  implements IPlacesTextSearch, IPlacesDetails {

  async search(): Promise<{ candidates: { placeId: string }[] }> {
    return {
      candidates: [
        { placeId: "p1" },
        { placeId: "p2" }
      ]
    }
  }

  async getDetails(input: { placeId: string }): Promise<PlaceDetails> {
    if (input.placeId === "p2") {
      throw new Error("DETAILS_RATE_LIMIT")
    }

    return {
      placeId: "p1",
      name: "Farmacia Central",
      lat: 40.4167,
      lng: -3.7035,
      address: "Calle Mayor 1"
    }
  }
}
