use serde::{Deserialize, Serialize};
use crate::external::normalizers::reviews::NormalizedReview;
use tracing::{info, instrument};

#[derive(Debug, Serialize, Deserialize)]
pub struct LocationScores {
    pub completitud: f64,
    pub conversion_potencial: f64,
    pub reputacion: f64,
    pub actividad: f64,
    pub overall: f64,
}

pub struct ScoringEngine;

impl ScoringEngine {
    #[instrument(skip(reviews))]
    pub fn calculate_scores(reviews: &[NormalizedReview]) -> LocationScores {
        info!(
            review_count = reviews.len(),
            user_action = "scoring:start",
            "Iniciando cálculo de puntuaciones"
        );

        let completitud = Self::calculate_completitud_score(reviews);
        let conversion_potencial = Self::calculate_conversion_score(reviews);
        let reputacion = Self::calculate_reputation_score(reviews);
        let actividad = Self::calculate_activity_score(reviews);
        let overall = (completitud + conversion_potencial + reputacion + actividad) / 4.0;

        info!(
            completitud = completitud,
            conversion = conversion_potencial,
            reputacion = reputacion,
            actividad = actividad,
            overall = overall,
            user_action = "scoring:success",
            "Puntuaciones calculadas"
        );

        LocationScores {
            completitud,
            conversion_potencial,
            reputacion,
            actividad,
            overall,
        }
    }

    fn calculate_completitud_score(reviews: &[NormalizedReview]) -> f64 {
        // Lógica simplificada para MVP
        let has_reviews = !reviews.is_empty();
        let has_responses = reviews.iter().any(|r| r.owner_reply_text.is_some());
        
        let mut score = 0.0;
        if has_reviews { score += 40.0; }
        if has_responses { score += 30.0; }
        
        // Bonificación por cantidad de reseñas
        let review_count = reviews.len() as f64;
        if review_count >= 10.0 { score += 20.0; }
        else if review_count >= 5.0 { score += 10.0; }
        
        score.min(100.0)
    }

    fn calculate_conversion_score(reviews: &[NormalizedReview]) -> f64 {
        if reviews.is_empty() { return 0.0; }
        
        let avg_rating = reviews.iter()
            .map(|r| r.rating as f64)
            .sum::<f64>() / reviews.len() as f64;
        
        // Convertir rating a escala 0-100
        (avg_rating / 5.0) * 100.0
    }

    fn calculate_reputation_score(reviews: &[NormalizedReview]) -> f64 {
        if reviews.is_empty() { return 0.0; }
        
        let total_reviews = reviews.len();
        let responded_reviews = reviews.iter()
            .filter(|r| r.owner_reply_text.is_some())
            .count();
        
        let response_rate = responded_reviews as f64 / total_reviews as f64;
        
        // Calcular tiempo de respuesta promedio
        let response_times: Vec<i64> = reviews.iter()
            .filter_map(|r| r.response_time_hours)
            .collect();
        
        let avg_response_time = if response_times.is_empty() {
            0.0
        } else {
            response_times.iter().sum::<i64>() as f64 / response_times.len() as f64
        };
        
        let mut score = response_rate * 70.0; // 70% peso para tasa de respuesta
        
        // Bonificación por tiempo de respuesta rápido
        if avg_response_time > 0.0 && avg_response_time <= 24.0 {
            score += 30.0;
        } else if avg_response_time <= 72.0 {
            score += 15.0;
        }
        
        score.min(100.0)
    }

    fn calculate_activity_score(reviews: &[NormalizedReview]) -> f64 {
        if reviews.is_empty() { return 0.0; }
        
        // Simular actividad basada en recencia de reseñas
        let recent_reviews = reviews.iter()
            .filter(|r| {
                if let Some(time) = &r.create_time {
                    chrono::DateTime::parse_from_rfc3339(time)
                        .map(|dt| dt > chrono::Utc::now().checked_sub_days(chrono::Days::new(30)).unwrap())
                        .unwrap_or(false)
                } else {
                    false
                }
            })
            .count();
        
        let activity_ratio = recent_reviews as f64 / reviews.len() as f64;
        activity_ratio * 100.0
    }
}