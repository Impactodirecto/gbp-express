**GBP EXPRESS**

**INFORME TÉCNICO FUNCIONAL (ITF)**

**📋 ITF — apps/desktop/src/components/ITF-DossierGenerator.tsx**

1.  Propósito Componente para generar dossiers personalizados de ubicaciones, mostrando análisis detallado y plan de mejoras.

2.  Responsabilidades y límites Hace: Muestra información completa de ubicación, diagnóstico VPC, benchmark local y plan de mejora. No hace: No implementa lógica de generación real de PDF (simula el proceso). Dependencias: React Router para navegación, Lucide React para iconos, Tauri API para comunicación con backend.

3.  Interfaces Componente funcional React que recibe locationId desde useParams. Input: locationId de los parámetros de la ruta. Output: Estructura JSX con análisis detallado y botón de generación.

4.  Modelos de datos interface LocationData { id: string name: string slug: string address?: string phone?: string website?: string overallScore: number reviewsCount: number rating: number lastUpdated: string }

interface DossierData { executiveSummary: string vpcDiagnosis: { visibility: number, engagement: number, conversion: number } localBenchmark: { averageRating: number, averageReviews: number, topCompetitor: string } improvementPlan: { quickWins: string\[\], mediumTerm: string\[\], longTerm: string\[\] } }

5.  Configuración Variables relevantes:

- Estados para carga, generación de dossier y error

- Funciones auxiliares para manejo de colores según puntuación

- Simulación de descarga de PDF generado

6.  Errores y fallos previstos Error: Fallo al cargar datos de ubicación o al generar dossier. Manejo: Estados de error con mensaje descriptivo y opción de volver a ubicaciones.

7.  Seguridad y privacidad PII: No maneja PII directamente. Cifrado: No aplica (componente de presentación). Seguridad: No expone información sensible sin autenticación.

8.  Pruebas Unit: Verifica renderizado correcto con datos simulados. Integration: Prueba navegación desde lista de ubicaciones y generación de dossier.

9.  Performance Complejidad: O(1) para renderizado estático. Impacto: Mínimo, solo durante carga inicial de datos.

10. Telemetría Logs eventos de carga de datos y generación de dossier.

11. TODOs y decisiones TODO: Conectar con backend real para generación de PDF. Decisión: Usar diseño de tarjetas para diferentes secciones del análisis.

**Conclusión**

Fortalezas: Interfaz completa para análisis detallado, plan de mejora estructurado, simulación de generación de PDF. Debilidades: Generación de PDF simulada actualmente, sin personalización avanzada del dossier. Conexiones: Integra múltiples análisis en una vista unificada para toma de decisiones. Utilidad: Proporciona una herramienta completa para evaluación y planificación de estrategias de mejora.

Vigésimo primer archivo creado y documentado.
