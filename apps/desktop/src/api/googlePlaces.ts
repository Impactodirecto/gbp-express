// IMPACTO DIRECTO DIGITAL S.L. - Gbp Express
// googlePlaces.ts - src/api/googlePlaces.ts
// [Módulo central para búsquedas reales en Google Places: Search, Details y Photos]

import axios from 'axios';

const GOOGLE_PLACES_BASE = 'https://maps.googleapis.com/maps/api/place';
const API_KEY = import.meta.env.VITE_GOOGLE_PLACES_API_KEY;

// -------------------------
// SEARCH (Nearby / Text Search)
// -------------------------
export async function searchPlaces(query: {
  keyword?: string;
  location: { lat: number; lng: number };
  radius?: number;
  type?: string;
}) {
  const { keyword, location, radius = 500, type } = query;

  const url = `${GOOGLE_PLACES_BASE}/textsearch/json`;

  const params: any = {
    key: API_KEY,
    query: keyword,
    location: `${location.lat},${location.lng}`,
    radius,
  };

  if (type) params.type = type;

  const res = await axios.get(url, { params });

  return res.data?.results || [];
}

// -------------------------
// DETAILS (place_id → ficha completa)
// -------------------------
export async function getPlaceDetails(placeId: string) {
  const url = `${GOOGLE_PLACES_BASE}/details/json`;

  const params = {
    key: API_KEY,
    place_id: placeId,
    fields: [
      'place_id',
      'name',
      'formatted_address',
      'geometry',
      'url',
      'formatted_phone_number',
      'international_phone_number',
      'opening_hours',
      'website',
      'business_status',
      'rating',
      'user_ratings_total',
      'photos',
      'reviews',
      'types',
      'vicinity',
      'price_level'
    ].join(','),
  };

  const res = await axios.get(url, { params });

  return res.data?.result || null;
}

// -------------------------
// PHOTOS (devolver URL directa de la foto)
// -------------------------
export function getPlacePhotoUrl(photoReference: string, maxWidth = 400) {
  return `${GOOGLE_PLACES_BASE}/photo?key=${API_KEY}&photoreference=${photoReference}&maxwidth=${maxWidth}`;
}
