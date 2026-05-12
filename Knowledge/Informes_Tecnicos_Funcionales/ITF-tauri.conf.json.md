**GBP EXPRESS**

**INFORME TÉCNICO FUNCIONAL (ITF)**

**📋 ITF — src-tauri/ITF-tauri.conf.json**

1.  Propósito Archivo de configuración principal de la aplicación Tauri que define permisos, seguridad y comportamiento del empaquetado.

2.  Responsabilidades y límites Hace: Define permisos de archivos, configuración de seguridad CSP, y parámetros de la ventana principal. No hace: No contiene lógica de la aplicación (solo metadatos de configuración). Dependencias: Estructura JSON estándar de Tauri v1.

3.  Interfaces No aplica (archivo de configuración estático). Input: Leído por el CLI de Tauri durante compilación y ejecución. Output: Comportamiento y permisos de la aplicación en tiempo de ejecución.

4.  Modelos de datos Estructura JSON con secciones: build, package, taur (con subsecciones allowlist, bundle, security, windows).

5.  Configuración Variables relevantes:

- productName: "GBP Express"

- identifier: "com.impactodirecto.gbp-express"

- scope de archivos: \$APPDATA/logs/*, \$APPDATA/data/*, \$APPDATA/audits/\*

- CSP: default-src 'self' con excepciones para imágenes y Google Maps

6.  Errores y fallos previstos Error: Configuración inválida de permisos o CSP que bloquea funcionalidad. Manejo: Validación por parte de Tauri CLI con mensajes de error descriptivos.

7.  Seguridad y privacidad PII: No maneja PII directamente. Cifrado: Define políticas de seguridad CSP para prevenir ataques XSS. Permisos: Restringe acceso a archivos solo a directorios necesarios.

8.  Pruebas Integration: Verifica que los permisos permitan las operaciones necesarias. Security: Prueba que el CSP bloquea accesos no autorizados.

9.  Performance Complejidad: O(1) (carga estática). Impacto: Mínimo, solo afecta arranque de aplicación.

10. Telemetría No aplica (archivo de configuración estático).

11. TODOs y decisiones TODO: Configurar updater para actualizaciones automáticas en producción. Decisión: Usar CSP restrictivo pero permitiendo acceso a Google Maps API.

**Conclusión**

Fortalezas: Configuración de seguridad robusta, permisos granulares, empaquetado multiplataforma. Debilidades: Sin actualizaciones automáticas configuradas, sin personalización por entorno. Conexiones: Define cómo la aplicación interactúa con el sistema operativo y recursos. Utilidad: Configuración central que garantiza seguridad y funcionalidad consistente en todas las plataformas.

Décimo archivo creado y documentado.
