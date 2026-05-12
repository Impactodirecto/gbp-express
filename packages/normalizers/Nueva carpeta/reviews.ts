import { Review } from '@gbp-express/shared';

export interface ReviewNormalizer {
  normalizeReviews(reviews: RawReview[]): NormalizedReview[];
}

export interface RawReview {
  id?: string;
  rating: number;
  text?: string;
  language?: string;
  createTime?: string;
  authorName?: string;
  ownerReply?: {
    text?: string;
    updateTime?: string;
  };
}

export interface NormalizedReview extends Review {
  responseTimeHours?: number;
}

// Implementación del normalizador
export class ReviewNormalizerImpl implements ReviewNormalizer {
  normalizeReviews(reviews: RawReview[]): NormalizedReview[] {
    return reviews.map(review => this.normalizeReview(review));
  }

  private normalizeReview(review: RawReview): NormalizedReview {
    // Calcular tiempo de respuesta en horas
    let responseTimeHours: number | undefined;
    
    if (review.ownerReply?.updateTime && review.createTime) {
      const replyTime = new Date(review.ownerReply.updateTime).getTime();
      const createTime = new Date(review.createTime).getTime();
      responseTimeHours = Math.floor((replyTime - createTime) / (1000 * 60 * 60));
    }

    return {
      id: review.id || `review_${Date.now()}`,
      rating: review.rating,
      text: review.text,
      language: review.language,
      createTime: review.createTime,
      authorMasked: this.maskAuthor(review.authorName),
      ownerReplyText: review.ownerReply?.text,
      ownerReplyTime: review.ownerReply?.updateTime,
      responseTimeHours
    };
  }

  private maskAuthor(authorName?: string): string | undefined {
    if (!authorName) return undefined;
    
    if (authorName.length <= 2) {
      return '*'.repeat(authorName.length);
    }
    
    return `${authorName.charAt(0)}***`;
  }
}