// Tipos base para ubicaciones
export interface Location {
  id: string;
  slug: string;
  name: string;
  address?: string;
  phone?: string;
  website?: string;
  placeId?: string;
  gbpLocationId?: string;
  overallScore: number;
  reviewsCount: number;
  rating: number;
  lastUpdated: string;
}

// Tipos para reseñas
export interface Review {
  id: string;
  rating: number;
  text?: string;
  language?: string;
  createTime?: string;
  authorMasked?: string;
  ownerReplyText?: string;
  ownerReplyTime?: string;
  responseTimeHours?: number;
}

// Tipos para puntuaciones
export interface LocationScores {
  completitud: number;
  conversionPotencial: number;
  reputacion: number;
  actividad: number;
  overall: number;
}