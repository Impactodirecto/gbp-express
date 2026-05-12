/* IMPACTO DIRECTO DIGITAL S.L. - GBP Express */
/* FakePlacesAdapterWithMissingFields.ts */
/* Ruta: src/domain/geo/adapters/fake/FakePlacesAdapterWithMissingFields.ts */
/* PASO 3 / PRUEBA 3 */

import {
  IPlacesTextSearch,
  IPlacesDetails,
  PlaceDetails
} from "../../ports/places"

export class FakePlacesAdapterWithMissingFields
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
    if (input.placeId === "p1") {
      return {
        placeId: "p1",
        name: "Farmacia Completa",
        lat: 40.4167,
        lng: -3.7035,
        address: "Calle Mayor 1"
      }
    }

    return {
      placeId: "p2",
      name: "Farmacia Incompleta"
    }
  }
}
