use serde::{Deserialize, Serialize};
use reqwest::Client;
use tracing::{info, error, instrument};
use anyhow::Result;
use uuid::Uuid;

#[derive(Debug, Serialize, Deserialize)]
pub struct PlaceDetails {
    pub place_id: String,
    pub name: String,
    pub address: Option<String>,
    pub phone: Option<String>,
    pub website: Option<String>,
    pub rating: Option<f64>,
    pub user_ratings_total: Option<u32>,
    pub reviews: Option<Vec<Review>>,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct Review {
    pub id: String,
    pub rating: i32,
    pub text: Option<String>,
    pub language: Option<String>,
    pub create_time: Option<String>,
    pub author_masked: Option<String>,
    pub owner_reply_text: Option<String>,
    pub owner_reply_time: Option<String>,
}

pub struct GooglePlacesAPI {
    client: Client,
    api_key: String,
}

impl GooglePlacesAPI {
    pub fn new(api_key: String) -> Self {
        Self {
            client: Client::new(),
            api_key,
        }
    }

    #[instrument(skip(self))]
    pub async fn fetch_place_details(&self, place_id: &str) -> Result<PlaceDetails> {
        let url = format!(
            "https://maps.googleapis.com/maps/api/place/details/json?place_id={}&fields=name,formatted_address,formatted_phone_number,website,rating,user_ratings_total,reviews&key={}",
            place_id, self.api_key
        );

        info!(
            place_id = %place_id,
            user_action = "api_call:places_details",
            "Solicitando detalles de lugar"
        );

        let response = self.client.get(&url)
            .send()
            .await?
            .json::<serde_json::Value>()
            .await?;

        if response["status"] != "OK" {
            error!(
                place_id = %place_id,
                status = %response["status"],
                error_msg = %response["error_message"],
                "Error en API de Google Places"
            );
            return Err(anyhow::anyhow!("API error: {}", response["status"]));
        }

        let result = response["result"].clone();
        
        let reviews = result["reviews"].as_array().map(|reviews| {
            reviews.iter().take(30).map(|r| Review {
                id: Uuid::new_v4().to_string(), // Google no da ID único para reseñas
                rating: r["rating"].as_i64().unwrap_or(0) as i32,
                text: r["text"].as_str().map(|s| s.to_string()),
                language: r["language"].as_str().map(|s| s.to_string()),
                create_time: r["time"].as_i64().map(|t| chrono::DateTime::from_timestamp(t, 0).unwrap().to_rfc3339()),
                author_masked: r["author_name"].as_str().map(|s| mask_author(s)),
                owner_reply_text: None, // Places API no da respuestas del dueño
                owner_reply_time: None,
            }).collect()
        });

        Ok(PlaceDetails {
            place_id: place_id.to_string(),
            name: result["name"].as_str().unwrap_or("").to_string(),
            address: result["formatted_address"].as_str().map(|s| s.to_string()),
            phone: result["formatted_phone_number"].as_str().map(|s| s.to_string()),
            website: result["website"].as_str().map(|s| s.to_string()),
            rating: result["rating"].as_f64(),
            user_ratings_total: result["user_ratings_total"].as_u64().map(|u| u as u32),
            reviews,
        })
    }

    #[instrument(skip(self))]
    pub async fn fetch_reviews_oauth(&self, location_id: &str) -> Result<Vec<Review>> {
        // Implementación pendiente para OAuth con Business Profile API
        // Por ahora devuelve un mock
        info!(
            location_id = %location_id,
            user_action = "api_call:gbp_reviews",
            "Solicitando reseñas con OAuth (mock)"
        );

        Ok(vec![
            Review {
                id: Uuid::new_v4().to_string(),
                rating: 5,
                text: Some("Excelente servicio".to_string()),
                language: Some("es".to_string()),
                create_time: Some("2023-01-01T00:00:00Z".to_string()),
                author_masked: Some("J***".to_string()),
                owner_reply_text: Some("Gracias por tu comentario".to_string()),
                owner_reply_time: Some("2023-01-02T00:00:00Z".to_string()),
            },
        ])
    }
}

fn mask_author(name: &str) -> String {
    if name.len() <= 2 {
        "*".repeat(name.len())
    } else {
        format!("{}***", &name[..1])
    }
}