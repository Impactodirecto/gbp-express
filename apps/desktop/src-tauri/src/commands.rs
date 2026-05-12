use serde::{Deserialize, Serialize};
use uuid::Uuid;
use crate::shared::db::{Database, NewLocation, NewCapture, NewReview};
use crate::shared::crypto::{generate_key, encrypt, decrypt};
use std::path::Path;
use tracing::{info, error, instrument};
use anyhow::Result;

#[derive(Debug, Serialize, Deserialize)]
pub struct CaptureRequest {
    pub slug: String,
    pub place_id: String,
    pub source: String, // "GBP_API" | "PLACES"
}

#[derive(Debug, Serialize, Deserialize)]
pub struct DossierRequest {
    pub location_id: String,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct AuditPayload {
    pub location_id: String,
    pub scores: serde_json::Value,
    pub gaps: Vec<serde_json::Value>,
    pub acciones_72h: Vec<String>,
}

#[tauri::command]
#[instrument(skip(db))]
pub async fn capture_location(
    db: tauri::State<'_, Database>,
    request: CaptureRequest,
) -> Result<String, String> {
    info!(
        location_slug = %request.slug,
        user_action = "capture:start",
        "Iniciando captura de ubicación"
    );

    // Simular captura de datos (reemplazar con conector real)
    let location = NewLocation {
        slug: request.slug.clone(),
        name: "Test Location".to_string(),
        address: Some("123 Main St".to_string()),
        phone: Some("+123456789".to_string()),
        website: Some("https://example.com".to_string()),
        place_id: Some(request.place_id),
        gbp_location_id: None,
    };

    let location_record = db.insert_location(location)
        .await
        .map_err(|e| format!("Error insertando location: {}", e))?;

    let capture = NewCapture {
        location_id: location_record.id.clone(),
        source: request.source,
        reviews_sampled: 0,
        rating_avg: Some(4.5),
        user_ratings_total: Some(100),
    };

    let capture_record = db.insert_capture(capture)
        .await
        .map_err(|e| format!("Error insertando capture: {}", e))?;

    // Simular reseñas (reemplazar con datos reales)
    let reviews = vec![
        NewReview {
            id: Uuid::new_v4().to_string(),
            rating: 5,
            text: Some("Great service!".to_string()),
            language: Some("en".to_string()),
            create_time: Some("2023-01-01T00:00:00Z".to_string()),
            author_masked: Some("A***".to_string()),
            owner_reply_text: None,
            owner_reply_time: None,
        },
    ];

    db.insert_reviews(&capture_record.id, reviews)
        .await
        .map_err(|e| format!("Error insertando reviews: {}", e))?;

    info!(
        location_id = %location_record.id,
        capture_id = %capture_record.id,
        user_action = "capture:success",
        "Captura completada"
    );

    Ok(location_record.id)
}

#[tauri::command]
#[instrument(skip(db))]
pub async fn generate_dossier(
    db: tauri::State<'_, Database>,
    request: DossierRequest,
) -> Result<String, String> {
    info!(
        location_id = %request.location_id,
        user_action = "dossier:start",
        "Generando dossier"
    );

    // Simular generación de dossier (reemplazar con lógica real)
    let dossier_path = format!("/data/{}/dossier.pdf", request.location_id);
    
    info!(
        location_id = %request.location_id,
        dossier_path = %dossier_path,
        user_action = "dossier:success",
        "Dossier generado"
    );

    Ok(dossier_path)
}

#[tauri::command]
#[instrument(skip(db))]
pub async fn submit_audit(
    db: tauri::State<'_, Database>,
    audit: AuditPayload,
) -> Result<(), String> {
    info!(
        location_id = %audit.location_id,
        user_action = "audit:submit",
        "Recibiendo auditoría"
    );

    // Simular guardado de auditoría (reemplazar con lógica real)
    let audit_json = serde_json::to_string(&audit)
        .map_err(|e| format!("Error serializando auditoría: {}", e))?;

    info!(
        location_id = %audit.location_id,
        user_action = "audit:success",
        "Auditoría guardada"
    );

    Ok(())
}

#[tauri::command]
pub fn log(payload: serde_json::Value) {
    tracing::info!(target: "renderer", payload = %payload);
}

// Función helper para registrar comandos en Tauri
pub fn register_commands() -> Vec<tauri::command::Command> {
    vec![
        tauri::command::Command::new("capture_location", capture_location),
        tauri::command::Command::new("generate_dossier", generate_dossier),
        tauri::command::Command::new("submit_audit", submit_audit),
        tauri::command::Command::new("log", log),
    ]
}