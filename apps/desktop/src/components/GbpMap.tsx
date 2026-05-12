// IMPACTO DIRECTO DIGITAL S.L. - Gbp Express
// GbpMap.tsx - src/components/GbpMap.tsx
// [Inicialización forzada del mapa Leaflet garantizando que el DOM existe]

import React, { useEffect, useRef } from 'react';
import {
  createGbpMap,
  updateGbpMarkers,
  destroyGbpMap
} from '../map/GbpLeafletManager';

import { bindMapMoveEvent, unbindMapEvents } from '../map/GbpMapEvents';

interface GbpMapProps {
  listings: any[];
  onMapMove?: (center: { lat: number; lng: number }) => void;
  className?: string;
}

const GbpMap: React.FC<GbpMapProps> = ({ listings, onMapMove, className }) => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const mapDivId = 'gbp-map-force';

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    // ← Fuerza espera al DOM para que exista el contenedor real
    setTimeout(() => {
      const mapInstance = createGbpMap(mapDivId);

      if (mapInstance) {
        mapInstance.invalidateSize();
        if (onMapMove) {
          bindMapMoveEvent(mapInstance, onMapMove);
        }
      }

      updateGbpMarkers(listings);
    }, 0);

    return () => {
      destroyGbpMap();
      unbindMapEvents();
    };
  }, [listings]);

  return (
    <div
      ref={wrapperRef}
      className={className ?? ''}
      style={{ width: '100%', height: '100%', background: '#ddd' }}
    >
      {/* Div REAL que usa Leaflet */}
      <div
        id={mapDivId}
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
};

export default GbpMap;
