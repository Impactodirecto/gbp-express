/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* GeolocationService.ts - apps/web/src/services/GeolocationService.ts */
/* Obtención de ubicación del agente mediante HTML5 Geolocation */

export interface Position {
  lat: number
  lng: number
}

export function getCurrentPosition(): Promise<Position> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject("Geolocalización no soportada")
      return
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        resolve({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude
        })
      },
      (err) => reject(err),
      { enableHighAccuracy: true }
    )
  })
}
