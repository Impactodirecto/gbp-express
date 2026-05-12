**GBP EXPRESS**

**INFORME TÉCNICO FUNCIONAL (ITF)**

**📋 ITF — src-tauri/src/ITF-commands.rs**

**1. Propósito**

Expone comandos Tauri para que el frontend (React) interactúe con el backend: captura de datos, generación de dossier y envío de auditorías.

**2. Responsabilidades y límites**

- **Hace**: Puente seguro entre UI y lógica de negocio.

- **No hace**: No contiene lógica de negocio (solo orquestación).

- **Dependencias**: **serde**, **uuid**, **tracing**, **anyhow**.

**3. Interfaces**

Rust

\#\[tauri::command\]

pub async fn capture_location(db: tauri::State\<'\_, Database\>, request: CaptureRequest) -\> Result\<String, String\>;

\#\[tauri::command\]

pub async fn generate_dossier(db: tauri::State\<'\_, Database\>, request: DossierRequest) -\> Result\<String, String\>;

\#\[tauri::command\]

pub async fn submit_audit(db: tauri::State\<'\_, Database\>, audit: AuditPayload) -\> Result\<(), String\>;

\#\[tauri::command\]

pub fn log(payload: serde_json::Value);

- **Input**: JSON serializable desde frontend.

- **Output**: **Result\<T, String\>** para manejo de errores.

**4. Modelos de datos**

rust

pub struct CaptureRequest { pub slug: String, pub place_id: String, pub source: String }

pub struct DossierRequest { pub location_id: String }

pub struct AuditPayload { pub location_id: String, pub scores: serde_json::Value, ... }

**5. Configuración**

- Registro en **main.rs**: **tauri::Builder::default().invoke_handler(register_commands())**.

- Estados: **db** como Tauri State.

**6. Errores y fallos previstos**

- **Error**: DB bloqueada, serialización JSON fallida.

- **Manejo**: Propaga **Result\<T, String\>** con logging.

**7. Seguridad y privacidad**

- **PII**: Sanitización en capas superiores.

- **Validación**: Inputs serializados (no inyección).

**8. Pruebas**

- **Unit**: Mock de DB para verificar flujos.

- **Integration**: Llamadas desde frontend real.

**9. Performance**

- **Complejidad**: O(1) para comandos simples.

- **Async**: Usa **async/await** para operaciones de DB.

**10. Telemetría**

Logs cada comando con **location_id** y **user_action**.

**11. TODOs y decisiones**

- **TODO**: Integrar conectores reales de Google APIs.

- **Decisión**: Usar **anyhow** para manejo de errores simplificado.

**✅ Conclusión**

**Fortalezas**: Puente seguro, logging estructurado, manejo claro de errores.\
**Debilidades**: Lógica simulada (pendiente integración APIs).\
**Conexiones**: Usado por frontend React; depende de **db.rs** y **logging.rs**.\
**Utilidad**: Expone toda la funcionalidad del sistema a la UI.

**Cuarto archivo creado y documentado.** 🛑
