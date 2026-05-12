import { Location } from '@gbp-express/shared';

export interface LocationNormalizer {
  normalizeLocation(rawLocation: RawLocation): Location;
}

export interface RawLocation {
  placeId: string;
  name: string;
  address?: string;
  phone?: string;
  website?: string;
  rating?: number;
  userRatingsTotal?: number;
}

// Implementación del normalizador
export class LocationNormalizerImpl implements LocationNormalizer {
  normalizeLocation(rawLocation: RawLocation): Location {
    return {
      id: `loc_${rawLocation.placeId}`,
      slug: this.generateSlug(rawLocation.name),
      name: rawLocation.name,
      address: rawLocation.address,
      phone: rawLocation.phone,
      website: rawLocation.website,
      placeId: rawLocation.placeId,
      overallScore: 0, // Se calculará después
      reviewsCount: rawLocation.userRatingsTotal || 0,
      rating: rawLocation.rating || 0,
      lastUpdated: new Date().toISOString()
    };
  }

  private generateSlug(name: string): string {
    return name
      .toLowerCase()
      .replace(/[^\w\s-]/g, '') // Eliminar caracteres especiales
      .replace(/[\s_-]+/g, '-') // Reemplazar espacios y guiones por un guión
      .replace(/^-+|-+$/g, ''); // Eliminar guiones al inicio y final
  }
}