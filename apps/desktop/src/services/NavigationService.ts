/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* NavigationService.ts - apps/web/src/services/NavigationService.ts */
/* Apertura de navegación externa hacia un destino */

export function navigateTo(lat: number, lng: number) {
  const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`
  window.open(url, "_blank")
}
