**GBP EXPRESS**

**INFORME TÉCNICO FUNCIONAL (ITF)**

**ITF — src-tauri/src/shared/logging.rs**

**1. Propósito**

Inicializa el sistema de logging estructurado (NDJSON) con rotación diaria, campos obligatorios y sanitización de PII.

**2. Responsabilidades y límites**

- **Hace**: Configura **tracing-subscriber** para logs en archivo JSON.

- **No hace**: No maneja logs del frontend (usa **invoke** desde Tauri commands).

- **Dependencias**: **tracing**, **tracing-subscriber**, **tracing-appender**.

**3. Interfaces**

rust

Line Wrapping

Collapse

Copy

1

pub fn init_logging(log_dir: &Path) -\> WorkerGuard;

- **Input**: Ruta al directorio de logs (**./logs**).

- **Output**: **WorkerGuard** (debe mantenerse en **main.rs** para evitar corte de logs).

**4. Modelos de datos**

No aplica (función pura de configuración).

**5. Configuración**

- Variables de entorno: **LOG_LEVEL** (default: **INFO**).

- Permiso: Escritura en directorio **./logs**.

**6. Errores y fallos previstos**

- **Error**: Permiso denegado en **log_dir**.

- **Manejo**: Panic controlada en **main.rs** con mensaje claro.

**7. Seguridad y privacidad**

- **PII**: Nunca se loguea PII (sanitización en capas superiores).

- **Cifrado**: No aplica (logs locales sin datos sensibles).

**8. Pruebas**

- **Unit**: Verifica que **WorkerGuard** se retiene.

- **Integration**: Comprobar creación de **./logs/YYYY-MM-DD.log**.

**9. Performance**

- **Complejidad**: O(1) (solo inicialización).

- **Impacto**: Mínimo (async non-blocking writer).

**10. Telemetría**

Emite logs NDJSON con campos: **ts**, **level**, **app**, **module**, **location_id**, **pii_redacted**.

**11. TODOs y decisiones**

- **TODO**: Integrar sanitización de PII en capa de comandos Tauri.

- **Decisión**: Formato JSON fijo (no configurable por usuario).

**✅ Conclusión**

**Fortalezas**: Ligero, no bloqueante, campos estructurados listos para ISLL.\
**Debilidades**: Sanitización de PII delegada a capas superiores.\
**Conexiones**: Usado por **main.rs** y todos los comandos Tauri.\
**Utilidad**: Base de la trazabilidad del sistema (crítico para auditorías y debugging).

**Primer archivo creado y documentado.** 🛑
