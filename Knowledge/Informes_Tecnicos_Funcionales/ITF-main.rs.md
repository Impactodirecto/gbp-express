**GBP EXPRESS**

**INFORME TÉCNICO FUNCIONAL (ITF)**

**ITF — src-tauri/src/ITF-main.rs**

1.  Propósito Punto de entrada de la aplicación GBP Express que inicializa todos los componentes y servicios necesarios.

2.  Responsabilidades y límites Hace: Configura logging, base de datos, cifrado y registra comandos Tauri. No hace: No contiene lógica de negocio (solo inicialización y orquestación). Dependencias: tauri, tokio, tracing, y módulos internos de la aplicación.

3.  Interfaces fn main() -\> Result\<(), Box\<dyn std::error::Error\>\> Input: Configuración desde archivo tauri.conf.json. Output: Aplicación Tauri en ejecución o error.

4.  Modelos de datos struct Config { app_env: String, log_level: String, encryption_master_key: Option\<String\>, }

struct AppState { db: Database, encryption_key: \[u8; 32\], }

5.  Configuración Variables de entorno: APP_ENV, LOG_LEVEL, ENCRYPTION_MASTER_KEY. Rutas: ./logs para logging, ./data para base de datos.

6.  Errores y fallos previstos Error: Fallo al crear directorios, inicializar logging o base de datos. Manejo: Propaga errores con logging detallado para diagnóstico.

7.  Seguridad y privacidad PII: No maneja PII directamente. Cifrado: Genera o carga clave maestra para componentes internos.

8.  Pruebas Integration: Verifica inicio completo de la aplicación. Smoke test: Comprueba que los servicios básicos estén disponibles.

9.  Performance Complejidad: O(1) para inicialización. Impacto: Mínimo, solo en arranque de aplicación.

10. Telemetría Logs eventos clave: startup, setup:success, errores de inicialización.

11. TODOs y decisiones TODO: Integrar con keyring del sistema para gestión segura de claves. Decisión: Usar tokio como runtime async por compatibilidad con Tauri.

**Conclusión**

Fortalezas: Inicialización completa y ordenada, logging desde el inicio, manejo de estado centralizado. Debilidades: Clave de cifrado temporal en desarrollo, sin recuperación de errores granular. Conexiones: Es el pegamento que une todos los componentes de la aplicación. Utilidad: Punto de entrada único que garantiza todos los servicios estén disponibles antes de aceptar solicitudes.

Noveno archivo creado y documentado.
