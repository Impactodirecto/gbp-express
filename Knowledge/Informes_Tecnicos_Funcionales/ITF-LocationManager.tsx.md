**GBP EXPRESS**

**INFORME TÉCNICO FUNCIONAL (ITF)**

**📋 ITF — apps/desktop/src/components/ITF-LocationManager.tsx**

1.  Propósito Componente para gestionar las ubicaciones de Google Business Profile, permitiendo ver, editar y eliminar ubicaciones existentes.

2.  Responsabilidades y límites Hace: Muestra lista completa de ubicaciones con detalles, acciones rápidas y navegación a funciones relacionadas. No hace: No implementa creación de ubicaciones (redirige a formulario dedicado). Dependencias: React Router para navegación, Lucide React para iconos, Tauri API para comunicación con backend.

3.  Interfaces Componente funcional React sin props. Input: Ninguno (componente autónomo). Output: Estructura JSX con lista detallada de ubicaciones y acciones.

4.  Modelos de datos interface Location { id: string name: string slug: string address?: string phone?: string website?: string placeId?: string overallScore: number reviewsCount: number lastUpdated: string }

5.  Configuración Variables relevantes:

- Estados para carga, error y lista de ubicaciones

- Funciones auxiliares para manejo de colores según puntuación

- Confirmación de eliminación con diálogo nativo

6.  Errores y fallos previstos Error: Fallo al cargar ubicaciones o al eliminar una ubicación. Manejo: Estados de error con opción de reintentar y confirmación para eliminación.

7.  Seguridad y privacidad PII: No maneja PII directamente. Cifrado: No aplica (componente de presentación). Seguridad: Confirmación explícita para eliminación de datos.

8.  Pruebas Unit: Verifica renderizado correcto con datos simulados. Integration: Prueba navegación a edición y dossier, eliminación de ubicaciones.

9.  Performance Complejidad: O(n) para renderizado de lista de ubicaciones. Impacto: Mínimo, solo durante carga inicial de datos.

10. Telemetría Logs eventos de navegación, carga de datos y eliminación de ubicaciones.

11. TODOs y decisiones TODO: Conectar con backend real para operaciones CRUD. Decisión: Usar diseño de lista detallada con acciones visibles.

**Conclusión**

Fortalezas: Interfaz completa para gestión, acciones rápidas accesibles, diseño responsivo. Debilidades: Datos simulados actualmente, sin paginación para grandes volúmenes. Conexiones: Centraliza la gestión de ubicaciones con acceso a dossier y edición. Utilidad: Proporciona control completo sobre las ubicaciones gestionadas en el sistema.

Vigésimo archivo creado y documentado.
