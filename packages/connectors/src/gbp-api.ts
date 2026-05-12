import { Review } from '@gbp-express/shared';

export interface GBPAPI {
  fetchReviews(locationId: string): Promise<Review[]>;
  publishUpdate(locationId: string, update: GBPUpdate): Promise<void>;
}

export interface GBPUpdate {
  description?: string;
  hours?: OpeningHours[];
  photos?: Photo[];
  posts?: Post[];
}

export interface OpeningHours {
  day: string;
  hours: string;
}

export interface Photo {
  url: string;
  caption?: string;
}

export interface Post {
  text: string;
  media?: Media;
}

export interface Media {
  url: string;
  mediaFormat: 'PHOTO' | 'VIDEO';
}

// Implementación mock para desarrollo
export class MockGBPAPI implements GBPAPI {
  async fetchReviews(locationId: string): Promise<Review[]> {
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

  async publishUpdate(locationId: string, update: GBPUpdate): Promise<void> {
    // Simular delay de red
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Simular publicación exitosa
    console.log(`Update published for location ${locationId}:`, update);
  }
}