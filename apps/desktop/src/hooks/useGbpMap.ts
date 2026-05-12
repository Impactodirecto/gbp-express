// IMPACTO DIRECTO DIGITAL S.L. - Gbp Express
// useGbpMap.ts - src/hooks/useGbpMap.ts
// [Hook para transformar resultados en datos compatibles con el mapa Leaflet de GBP Express]

import { useMemo } from 'react';
import type { GbpListingMarkerData } from '../map/GbpLeafletManager';

interface RawListing {
  id: string;
  name: string;
  lat?: number;
  lng?: number;
  address?: string;
  url?: string;
  image?: string;
}

export function useGbpMap(listings: RawListing[]): GbpListingMarkerData[] {
  return useMemo(() => {
    return listings
      .filter((item) => item.lat != null && item.lng != null)
      .map((item) => ({
        id: item.id,
        title: item.name,
        lat: item.lat!,
        lng: item.lng!,
        address: item.address ?? '',
        url: item.url ?? '',
        thumbnail: item.image ?? '',
      }));
  }, [listings]);
}
