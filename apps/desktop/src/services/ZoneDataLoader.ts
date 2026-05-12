/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* ZoneDataLoader.ts - src/services/ZoneDataLoader.ts */
/* Servicio encargado de cargar y preparar los datos de una zona asignada */

import { ZoneViewData, ZoneBusiness, ZonePolygon } from "../types/ZoneViewTypes"
import { AppInventory } from "../store/BusinessStore"
import { CityBuilder } from "../engine/CityBuilder"

export class ZoneDataLoader {
  static loadZone(zoneId: string): ZoneViewData {
    const polygon: ZonePolygon | null = CityBuilder.getZonePolygon(zoneId)
    const businesses: ZoneBusiness[] = AppInventory.filter(
      (b) => b.zoneId === zoneId
    ).map((b) => ({
      id: b.id,
      name: b.name,
      category: b.category,
      lat: b.lat,
      lng: b.lng,
      status: b.status ?? "ok",
      internalCode: b.internalCode ?? b.id
    }))

    return {
      zoneId,
      polygon,
      businesses,
      totalBusinesses: businesses.length
    }
  }
}
