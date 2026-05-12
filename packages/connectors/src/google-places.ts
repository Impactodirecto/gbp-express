import { Location, Review } from '@gbp-express/shared';

export interface GooglePlacesAPI {
  fetchPlaceDetails(placeId: string): Promise<PlaceDetails>;
  fetchReviews(placeId: string): Promise<Review[]>;
}

export interface PlaceDetails {
  placeId: string;
  name: string;
  address: string;
  phone?: string;
  website?: string;
  rating?: number;
  userRatingsTotal?: number;
  reviews?: Review[];
}

// Implementación mock para desarrollo
export class MockGooglePlacesAPI implements GooglePlacesAPI {
  async fetchPlaceDetails(placeId: string): Promise<PlaceDetails> {
    // Simular delay de red
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Datos simulados
    return {
      placeId,
      name: 'Clínica Dental Roma',
      address: 'Calle de la Paz 15, 28012 Madrid, España',
      phone: '+34 912 345 678',
      website: 'https://clinicadentalroma.es',
      rating: 4.5,
      userRatingsTotal: 42
    };
  }

  async fetchReviews(placeId: string): Promise<Review[]> {
    // Simular delay de red
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Datos simulados
    return [
      {
        id: '1',
        rating: 5,
        text: 'Excelente servicio y muy profesional.',
        language: 'es',
        createTime: '2023-06-10T10:30:00Z',
        authorMasked: 'Juan P.',
        ownerReplyText: 'Gracias por tu comentario.',
        ownerReplyTime: '2023-06-11T09:15:00Z',
        responseTimeHours: 23
      },
      {
        id: '2',
        rating: 4,
        text: 'Buena experiencia en general.',
        language: 'es',
        createTime: '2023-06-05T14:20:00Z',
        authorMasked: 'María G.',
        ownerReplyText: 'Agradecemos tu visita.',
        ownerReplyTime: '2023-06-06T11:30:00Z',
        responseTimeHours: 21
      }
    ];
  }
}