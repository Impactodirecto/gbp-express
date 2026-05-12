// IMPACTO DIRECTO DIGITAL S.L. - Gbp Express
// GbpMapEvents.ts - src/map/GbpMapEvents.ts
// [Gestión de eventos de movimiento y zoom para el mapa Leaflet en GBP Express]

import * as L from 'leaflet';

let currentHandlers: Array<() => void> = [];

export function bindMapMoveEvent(
  map: L.Map,
  onMove: (bounds: L.LatLngBounds) => void
) {
  unbindMapEvents();

  const handler = () => {
    const b = map.getBounds();
    onMove(b);
  };

  map.on('moveend', handler);
  map.on('zoomend', handler);

  currentHandlers.push(() => map.off('moveend', handler));
  currentHandlers.push(() => map.off('zoomend', handler));
}

export function unbindMapEvents() {
  if (currentHandlers.length > 0) {
    currentHandlers.forEach(off => off());
    currentHandlers = [];
  }
}
