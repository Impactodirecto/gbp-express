// IMPACTO DIRECTO DIGITAL S.L. - Gbp Express
// useGooglePlaces.ts - src/hooks/useGooglePlaces.ts
// [Hook para ejecutar búsquedas reales en Google Places y generar pines para el mapa]

import { useState } from 'react';
import { searchPlaces, getPlaceDetails, getPlacePhotoUrl } from '../api/googlePlaces';
import type { GbpListingMarkerData } from '../map/GbpLeafletManager';

interface SearchParams {
  keyword: string;
  location: { lat: number; lng: number };
  radius?: number;
  type?: string;
}

export function useGooglePlaces() {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<GbpListingMarkerData[]>([]);

  async function runSearch(params: SearchParams) {
    try {
      setLoading(true);

      const nearby = await searchPlaces(params);

      const markers: GbpListingMarkerData[] = [];

      for (const item of nearby) {
        if (!item.place_id) continue;

        const details = await getPlaceDetails(item.place_id);
        if (!details) continue;

        const firstPhoto = details.photos?.[0]?.photo_reference;

        markers.push({
          id: item.place_id,
          title: details.name,
          lat: details.geometry?.location?.lat,
          lng: details.geometry?.location?.lng,
          address: details.formatted_address ?? '',
          url: details.url ?? '',
          thumbnail: firstPhoto ? getPlacePhotoUrl(firstPhoto, 300) : '',
        });
      }

      setResults(markers);
    } catch (err) {
      console.error('Error searching places:', err);
    } finally {
      setLoading(false);
    }
  }

  return {
    loading,
    results,
    runSearch,
  };
}
