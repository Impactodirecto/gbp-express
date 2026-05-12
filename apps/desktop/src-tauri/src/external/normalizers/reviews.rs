use serde::{Deserialize, Serialize};
use crate::external::connectors::google::Review as RawReview;
use tracing::{info, instrument};

#[derive(Debug, Serialize, Deserialize)]
pub struct NormalizedReview {
    pub id: String,
    pub rating: i32,
    pub text: Option<String>,
    pub language: Option<String>,
    pub create_time: Option<String>,
    pub author_masked: Option<String>,
    pub owner_reply_text: Option<String>,
    pub owner_reply_time: Option<String>,
    pub response_time_hours: Option<i64>,
}

pub struct ReviewNormalizer;

impl ReviewNormalizer {
    #[instrument(skip(reviews))]
    pub fn normalize_reviews(reviews: Vec<RawReview>) -> Vec<NormalizedReview> {
        info!(
            review_count = reviews.len(),
            user_action = "normalize:start",
            "Iniciando normalización de reseñas"
        );

        let normalized: Vec<NormalizedReview> = reviews
            .into_iter()
            .map(|raw| Self::normalize_single_review(raw))
            .collect();

        info!(
            normalized_count = normalized.len(),
            user_action = "normalize:success",
            "Normalización completada"
        );

        normalized
    }

    fn normalize_single_review(raw: RawReview) -> NormalizedReview {
        let response_time_hours = Self::calculate_response_time(&raw.owner_reply_time, &raw.create_time);

        NormalizedReview {
            id: raw.id,
            rating: raw.rating,
            text: raw.text,
            language: raw.language,
            create_time: raw.create_time,
            author_masked: raw.author_masked,
            owner_reply_text: raw.owner_reply_text,
            owner_reply_time: raw.owner_reply_time,
            response_time_hours,
        }
    }

    fn calculate_response_time(reply_time: &Option<String>, create_time: &Option<String>) -> Option<i64> {
        match (reply_time, create_time) {
            (Some(reply), Some(create)) => {
                let reply_dt = chrono::DateTime::parse_from_rfc3339(reply).ok()?;
                let create_dt = chrono::DateTime::parse_from_rfc3339(create).ok()?;
                let duration = reply_dt.signed_duration_since(create_dt);
                Some(duration.num_hours())
            }
            _ => None,
        }
    }
}