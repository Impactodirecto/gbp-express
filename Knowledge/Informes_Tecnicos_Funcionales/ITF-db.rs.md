**GBP EXPRESS**

**INFORME TÉCNICO FUNCIONAL (ITF)**

### **📋 ITF —** src-tauri/src/shared/db.rs

#### 1. Propósito

Gestiona toda la persistencia en SQLite (locations, captures, reviews, manifests, audits) con migraciones automáticas y queries tipadas.

#### 2. Responsabilidades y límites

- **Hace**: CRUD básico, migraciones, transacciones.

- **No hace**: No maneja lógica de negocio (solo persistencia).

- **Dependencias**: **sqlx**, **uuid**, **chrono**.

#### 3. Interfaces

rust

pub async fn new(db_path: &Path) -\> Result\<Database, sqlx::Error\>;

pub async fn insert_location(&self, location: NewLocation) -\> Result\<Location, sqlx::Error\>;

pub async fn insert_capture(&self, capture: NewCapture) -\> Result\<Capture, sqlx::Error\>;

pub async fn insert_reviews(&self, capture_id: &str, reviews: Vec\<NewReview\>) -\> Result\<(), sqlx::Error\>;

pub async fn get_location_by_slug(&self, slug: &str) -\> Result\<Option\<Location\>, sqlx::Error\>;

**4. Modelos de datos**

rust

pub struct Location { /\* campos de tabla locations \*/ }

pub struct NewLocation { /\* datos para crear Location \*/ }

pub struct Capture { /\* campos de tabla captures \*/ }

// ... otros structs para mapeo

#### 5. Configuración

- Ruta DB: **./data/gbp-express.db** (configurable).

- Migraciones: En **/src-tauri/migrations/**.

#### 6. Errores y fallos previstos

- **Error**: DB bloqueada, migración fallida.

- **Manejo**: Propaga **sqlx::Error** con logging.

#### 7. Seguridad y privacidad

- **PII**: No sanitiza (delegado a capas superiores).

- **Cifrado**: DB en texto claro (snapshots cifrados aparte).

#### 8. Pruebas

- **Unit**: Verifica inserciones y queries.

- **Integration**: Prueba migraciones en DB real.

#### 9. Performance

- **Complejidad**: O(1) para queries simples.

- **Optimización**: Pool de conexiones, transacciones.

#### 10. Telemetría

Logs cada operación (ej: "Insertada location X").

#### 11. TODOs y decisiones

- **TODO**: Añadir métodos para manifests y audits.

- **Decisión**: Usar sqlx (compile-time checks) en vez de diesel.

### **✅ Conclusión**

**Fortalezas**: Queries tipadas, migraciones automáticas, pool eficiente.\
**Debilidades**: No cifra DB (solo snapshots).\
**Conexiones**: Usado por todos los módulos que persisten datos.\
**Utilidad**: Capa de abstracción para toda la persistencia local.

**Tercer archivo creado y documentado.** 🛑
