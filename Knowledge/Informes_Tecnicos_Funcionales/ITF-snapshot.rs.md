**GBP EXPRESS**

**INFORME TÉCNICO FUNCIONAL (ITF)**

**📋 ITF — src-tauri/src/shared/ITF-snapshot.rs**

1.  Propósito Gestiona la creación y lectura de snapshots cifrados de reseñas, incluyendo compresión, cifrado y generación de manifiestos de integridad.

2.  Responsabilidades y límites Hace: Crea snapshots cifrados con compresión gzip, calcula SHA256, genera manifiestos y gestiona estructura de directorios. No hace: No valida los contenidos de las reseñas (asume datos normalizados). Dependencias: sodiumoxide para cifrado, flate2 para compresión, sha2 para hashes.

3.  Interfaces pub fn new(base_path: PathBuf, encryption_key: \[u8; 32\]) -\> Self; pub async fn create_snapshot(&self, location_slug: &str, reviews: Vec\<NormalizedReview\>, source: String) -\> Result\<(PathBuf, SnapshotManifest)\>; pub async fn read_snapshot(&self, location_slug: &str, date: &str) -\> Result\<(Vec\<NormalizedReview\>, SnapshotManifest)\>; Input: Slug de ubicación, vector de reseñas normalizadas y fuente para creación; slug y fecha para lectura. Output: Ruta del archivo y manifiesto para creación; vector de reseñas y manifiesto para lectura.

4.  Modelos de datos pub struct SnapshotManifest { pub snapshot_id: String, pub collected_at: String, pub source: String, pub count: usize, pub sha256: String, pub schema_version: i32, pub reviews_sampled: bool, }

5.  Configuración Requiere ruta base para snapshots (/data) y clave de cifrado de 32 bytes. Estructura de directorios: /data/\<location_slug\>/\<YYYY\>/\<MM\>/reviews_YYYY-MM-DD.json.gz.enc

6.  Errores y fallos previstos Error: Permisos denegados, clave inválida, archivo corrupto, formato de fecha inválido. Manejo: Propaga anyhow::Error con logging detallado.

7.  Seguridad y privacidad PII: Los datos siempre están cifrados en reposo. Cifrado: Usa libsodium (secretbox) con clave simétrica.

8.  Pruebas Unit: Verifica creación/lectura con datos de prueba. Integration: Prueba flujo completo con reseñas reales.

9.  Performance Complejidad: O(n) para creación (lineal con tamaño de datos). Optimización: Compresión y cifrado en memoria para evitar I/O temporal.

10. Telemetría Logs inicio/fin de operaciones con rutas y conteos.

11. TODOs y decisiones TODO: Implementar manejo de versiones múltiples del mismo día (\_\_r2). Decisión: Usar formato JSON para snapshots (versus binario) por compatibilidad.

**Conclusión**

Fortalezas: Seguridad robusta, integridad verificable, estructura organizada, logging completo. Debilidades: Sin manejo de versiones múltiples aún, sin recuperación de errores parcial. Conexiones: Recibe reseñas normalizadas, almacena datos cifrados para auditoría y análisis. Utilidad: Componente crítico para persistencia segura de datos sensibles y cumplimiento normativo.
