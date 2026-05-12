use sqlx::{Sqlite, SqlitePool, migrate::MigrateDatabase};
use std::path::Path;
use tracing::{info, error};
use uuid::Uuid;

pub struct Database {
    pool: SqlitePool,
}

impl Database {
    pub async fn new(db_path: &Path) -> Result<Self, sqlx::Error> {
        let db_url = format!("sqlite:{}", db_path.display());
        
        // Crear DB si no existe
        if !Sqlite::database_exists(&db_url).await.unwrap_or(false) {
            Sqlite::create_database(&db_url).await?;
            info!("Base de datos creada en: {}", db_url);
        }

        let pool = SqlitePool::connect(&db_url).await?;
        
        // Ejecutar migraciones
        sqlx::migrate!("./migrations").run(&pool).await?;
        info!("Migraciones aplicadas correctamente");

        Ok(Database { pool })
    }

    pub async fn insert_location(&self, location: NewLocation) -> Result<Location, sqlx::Error> {
        let id = Uuid::new_v4();
        let now = chrono::Utc::now().to_rfc3339();
        
        sqlx::query_as!(
            Location,
            r#"
            INSERT INTO locations (id, slug, name, address, phone, website, place_id, gbp_location_id, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            RETURNING *
            "#,
            id.to_string(),
            location.slug,
            location.name,
            location.address,
            location.phone,
            location.website,
            location.place_id,
            location.gbp_location_id,
            now,
            now
        )
        .fetch_one(&self.pool)
        .await
    }

    pub async fn insert_capture(&self, capture: NewCapture) -> Result<Capture, sqlx::Error> {
        let id = Uuid::new_v4();
        let now = chrono::Utc::now().to_rfc3339();
        
        sqlx::query_as!(
            Capture,
            r#"
            INSERT INTO captures (id, location_id, source, collected_at, reviews_sampled, rating_avg, user_ratings_total)
            VALUES (?, ?, ?, ?, ?, ?, ?)
            RETURNING *
            "#,
            id.to_string(),
            capture.location_id,
            capture.source,
            now,
            capture.reviews_sampled,
            capture.rating_avg,
            capture.user_ratings_total
        )
        .fetch_one(&self.pool)
        .await
    }

    pub async fn insert_reviews(&self, capture_id: &str, reviews: Vec<NewReview>) -> Result<(), sqlx::Error> {
        let mut tx = self.pool.begin().await?;
        
        for review in reviews {
            sqlx::query!(
                r#"
                INSERT INTO reviews (id, capture_id, rating, text, language, create_time, author_masked, owner_reply_text, owner_reply_time)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                "#,
                review.id,
                capture_id,
                review.rating,
                review.text,
                review.language,
                review.create_time,
                review.author_masked,
                review.owner_reply_text,
                review.owner_reply_time
            )
            .execute(&mut tx)
            .await?;
        }
        
        tx.commit().await?;
        Ok(())
    }

    pub async fn get_location_by_slug(&self, slug: &str) -> Result<Option<Location>, sqlx::Error> {
        sqlx::query_as!(
            Location,
            "SELECT * FROM locations WHERE slug = ?",
            slug
        )
        .fetch_optional(&self.pool)
        .await
    }

    pub async fn get_latest_capture(&self, location_id: &str) -> Result<Option<Capture>, sqlx::Error> {
        sqlx::query_as!(
            Capture,
            "SELECT * FROM captures WHERE location_id = ? ORDER BY collected_at DESC LIMIT 1",
            location_id
        )
        .fetch_optional(&self.pool)
        .await
    }
}

// Structs para mapeo de datos
#[derive(Debug)]
pub struct Location {
    pub id: String,
    pub slug: String,
    pub name: String,
    pub address: Option<String>,
    pub phone: Option<String>,
    pub website: Option<String>,
    pub place_id: Option<String>,
    pub gbp_location_id: Option<String>,
    pub created_at: String,
    pub updated_at: String,
}

pub struct NewLocation {
    pub slug: String,
    pub name: String,
    pub address: Option<String>,
    pub phone: Option<String>,
    pub website: Option<String>,
    pub place_id: Option<String>,
    pub gbp_location_id: Option<String>,
}

#[derive(Debug)]
pub struct Capture {
    pub id: String,
    pub location_id: String,
    pub source: String,
    pub collected_at: String,
    pub reviews_sampled: i32,
    pub rating_avg: Option<f64>,
    pub user_ratings_total: Option<i64>,
}

pub struct NewCapture {
    pub location_id: String,
    pub source: String,
    pub reviews_sampled: i32,
    pub rating_avg: Option<f64>,
    pub user_ratings_total: Option<i64>,
}

pub struct NewReview {
    pub id: String,
    pub rating: i32,
    pub text: Option<String>,
    pub language: Option<String>,
    pub create_time: Option<String>,
    pub author_masked: Option<String>,
    pub owner_reply_text: Option<String>,
    pub owner_reply_time: Option<String>,
}