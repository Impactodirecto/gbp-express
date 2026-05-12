use serde::{Deserialize, Serialize};
use std::path::{Path, PathBuf};
use crate::shared::crypto::{encrypt, generate_key};
use crate::external::normalizers::reviews::NormalizedReview;
use tracing::{info, error, instrument};
use anyhow::Result;
use std::fs;
use uuid::Uuid;
use sha2::{Sha256, Digest};

#[derive(Debug, Serialize, Deserialize)]
pub struct SnapshotManifest {
    pub snapshot_id: String,
    pub collected_at: String,
    pub source: String,
    pub count: usize,
    pub sha256: String,
    pub schema_version: i32,
    pub reviews_sampled: bool,
}

pub struct SnapshotManager {
    base_path: PathBuf,
    encryption_key: [u8; 32],
}

impl SnapshotManager {
    pub fn new(base_path: PathBuf, encryption_key: [u8; 32]) -> Self {
        Self {
            base_path,
            encryption_key,
        }
    }

    #[instrument(skip(self, reviews))]
    pub async fn create_snapshot(
        &self,
        location_slug: &str,
        reviews: Vec<NormalizedReview>,
        source: String,
    ) -> Result<(PathBuf, SnapshotManifest)> {
        info!(
            location_slug = %location_slug,
            review_count = reviews.len(),
            user_action = "snapshot:start",
            "Creando snapshot de reseñas"
        );

        let now = chrono::Utc::now();
        let date_str = now.format("%Y-%m-%d").to_string();
        let snapshot_id = Uuid::new_v4().to_string();
        
        // Crear directorio si no existe
        let dir_path = self.base_path
            .join(location_slug)
            .join(now.format("%Y").to_string())
            .join(now.format("%m").to_string());
        fs::create_dir_all(&dir_path)?;
        
        // Serializar reseñas a JSON
        let json_data = serde_json::to_string(&reviews)?;
        let json_bytes = json_data.as_bytes();
        
        // Calcular SHA256 antes de cifrar
        let mut hasher = Sha256::new();
        hasher.update(json_bytes);
        let sha256 = format!("{:x}", hasher.finalize());
        
        // Comprimir con gzip
        let mut gzip_bytes = Vec::new();
        {
            let mut encoder = flate2::write::GzEncoder::new(&mut gzip_bytes, flate2::Compression::default());
            std::io::Write::write_all(&mut encoder, json_bytes)?;
            encoder.finish()?;
        }
        
        // Cifrar datos
        let key = sodiumoxide::crypto::secretbox::Key::from_slice(&self.encryption_key)
            .ok_or_else(|| anyhow::anyhow!("Clave de cifrado inválida"))?;
        let encrypted_data = encrypt(&gzip_bytes, &key)?;
        
        // Determinar si es una muestra
        let reviews_sampled = reviews.len() < 30;
        
        // Escribir archivo cifrado
        let filename = format!("reviews_{}.json.gz.enc", date_str);
        let snapshot_path = dir_path.join(filename);
        fs::write(&snapshot_path, encrypted_data)?;
        
        // Crear manifest
        let manifest = SnapshotManifest {
            snapshot_id,
            collected_at: now.to_rfc3339(),
            source,
            count: reviews.len(),
            sha256,
            schema_version: 1,
            reviews_sampled,
        };
        
        // Escribir manifest
        let manifest_path = dir_path.join("manifest.json");
        let manifest_json = serde_json::to_string_pretty(&manifest)?;
        fs::write(manifest_path, manifest_json)?;
        
        info!(
            location_slug = %location_slug,
            snapshot_path = %snapshot_path.display(),
            review_count = reviews.len(),
            user_action = "snapshot:success",
            "Snapshot creado exitosamente"
        );
        
        Ok((snapshot_path, manifest))
    }

    #[instrument(skip(self))]
    pub async fn read_snapshot(
        &self,
        location_slug: &str,
        date: &str,
    ) -> Result<(Vec<NormalizedReview>, SnapshotManifest)> {
        info!(
            location_slug = %location_slug,
            date = %date,
            user_action = "snapshot:read",
            "Leyendo snapshot de reseñas"
        );

        let date_parts: Vec<&str> = date.split('-').collect();
        if date_parts.len() != 3 {
            return Err(anyhow::anyhow!("Formato de fecha inválido, se espera YYYY-MM-DD"));
        }
        
        let snapshot_path = self.base_path
            .join(location_slug)
            .join(date_parts[0])
            .join(date_parts[1])
            .join(format!("reviews_{}.json.gz.enc", date));
        
        let manifest_path = self.base_path
            .join(location_slug)
            .join(date_parts[0])
            .join(date_parts[1])
            .join("manifest.json");
        
        // Leer y parsear manifest
        let manifest_json = fs::read_to_string(&manifest_path)?;
        let manifest: SnapshotManifest = serde_json::from_str(&manifest_json)?;
        
        // Leer archivo cifrado
        let encrypted_data = fs::read(&snapshot_path)?;
        
        // Descifrar datos
        let key = sodiumoxide::crypto::secretbox::Key::from_slice(&self.encryption_key)
            .ok_or_else(|| anyhow::anyhow!("Clave de cifrado inválida"))?;
        let gzip_bytes = crate::shared::crypto::decrypt(&encrypted_data, &key)?;
        
        // Descomprimir
        let mut decoder = flate2::read::GzDecoder::new(gzip_bytes.as_slice());
        let mut json_bytes = Vec::new();
        std::io::Read::read_to_end(&mut decoder, &mut json_bytes)?;
        
        // Parsear JSON
        let reviews: Vec<NormalizedReview> = serde_json::from_slice(&json_bytes)?;
        
        info!(
            location_slug = %location_slug,
            date = %date,
            review_count = reviews.len(),
            user_action = "snapshot:read:success",
            "Snapshot leído exitosamente"
        );
        
        Ok((reviews, manifest))
    }
}