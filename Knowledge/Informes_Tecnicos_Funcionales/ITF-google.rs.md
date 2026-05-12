**GBP EXPRESS**

**INFORME TÉCNICO FUNCIONAL (ITF)**

**📋 ITF — src-tauri/src/external/connectors/ITF-google.rs**

**1. Propósito**

Conecta con Google Places API y Business Profile API para capturar datos de ubicaciones y reseñas.

**2. Responsabilidades y límites**

- **Hace**: Fetch de place details y reviews (OAuth o público).

- **No hace**: No procesa ni normaliza datos (solo captura cruda).

- **Dependencias**: **reqwest**, **serde**, **uuid**.

**3. Interfaces**

rust

1

2

3

pub fn new(api_key: String) -\> Self;

pub async fn fetch_place_details(&self, place_id: &str) -\> Result\<PlaceDetails\>;

pub async fn fetch_reviews_oauth(&self, location_id: &str) -\> Result\<Vec\<Review\>\>;

- **Input**: **place_id** o **location_id** + API key.

- **Output**: Estructuras tipadas o error.

**4. Modelos de datos**

rust

1

2

pub struct PlaceDetails { /\* campos de lugar \*/ }

pub struct Review { /\* campos de reseña \*/ }

**5. Configuración**

- API key: Variable de entorno **GOOGLE_API_KEY**.

- OAuth: Pendiente implementación (**GBP_OAUTH_CLIENT_ID**).

**6. Errores y fallos previstos**

- **Error**: Rate limit, API key inválida, lugar no encontrado.

- **Manejo**: Propaga **anyhow::Error** con logging.

**7. Seguridad y privacidad**

- **PII**: Masking de nombres de autores.

- **Credenciales**: API key inyectada (no hardcode).

**8. Pruebas**

- **Unit**: Mock de respuestas de API.

- **Integration**: Llamadas reales con sandbox key.

**9. Performance**

- **Complejidad**: O(1) por llamada a API.

- **Límites**: Maneja rate limits con retry (pendiente).

**10. Telemetría**

Logs cada llamada a API con **place_id** y **user_action**.

**11. TODOs y decisiones**

- **TODO**: Implementar OAuth para Business Profile API.

- **Decisión**: Usar **reqwest** por simplicidad (sobre **hyper**).

**✅ Conclusión**

**Fortalezas**: Tipado seguro, logging estructurado, masking de PII.\
**Debilidades**: OAuth pendiente, sin manejo de rate limits.\
**Conexiones**: Usado por **commands.rs** para capturar datos.\
**Utilidad**: Fuente primaria de datos externos del sistema.

**Quinto archivo creado y documentado.** 🛑
