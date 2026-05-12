# **ROADMAP GBP EXPRESS – (RESUMEN)**

**ARQUITECTURA ESCALABLE IMPACTO DIRECTO\
Versión de trabajo resumida**
=========================================

# 

**MÓDULO 1 — GEO ENGINE & CITY BUILDER\
(Documento oficial — versión correcta)**
========================================

El Módulo 1 constituye el motor geomap de GBP Express.\
Es responsable de:

• Capturar ciudad por bloques\
• Transformar los datos en inventario sólido\
• Determinar la configuración ideal de agentes\
• Construir zonas manuales y automáticas\
• Producir mapas operativos y estructuras geoespaciales

El módulo se divide en ocho fases, desde la captura inicial hasta el refinamiento final del motor.

# **FASE 1 — Captura y Procesamiento por URL**

Objetivo: interpretar URLs de Google Maps, obtener coordenadas, capturar negocios y generar bloques estructurados.

**PASO 1** Backend Geo (Ciudad, Bloque, Negocio)\
**PASO 2** Parser de URL\
**PASO 3** BloqueProcessor (Text Search → Details)\
**PASO 4** CityBlocksView (UI de bloques)\
**PASO 5** Estado final de Ciudad (totales, densidad, progreso)

\
**FASE 2 — Inventario General de Ciudad**
=========================================

Objetivo: transformar los datos capturados en un inventario útil para análisis y posterior distribución en zonas.

**PASO 1** BusinessIndexEngine\
**PASO 2** CityInventoryView

# **FASE 3 — Configuración de Agentes**

Objetivo: determinar cuántos agentes se necesitan para cubrir la ciudad y cómo distribuir la carga.

**PASO 1** AgentRecommender\
**PASO 2** AgentConfigView

\
**FASE 4 — Explorador Avanzado (Inspector Manual)**
===================================================

Objetivo: dotar al sistema de un motor interactivo que permita inspección precisa de puntos, detección de oportunidades y preparación para la construcción manual de zonas.

**PASO 1** Panel del Zone Inspector\
UI inicial: activar/desactivar Inspector y visualizar datos relevantes.

**PASO 2** ZoneInspectorStore\
Estado global: enabled, coords, resets.

**PASO 3** OpportunityEngine & OpportunityView\
Detección preliminar de oportunidades en base a datos disponibles.

**PASO 4** Captura de Coordenadas\
Clic en mapa → lat/lng → envío al store.

**PASO 5** Marcador Visual Dinámico\
Un único marcador que se mueve siguiendo los clics del Inspector.

# **FASE 5 — City Builder Manual (Construcción Manual de Zonas)**

Objetivo: permitir al usuario construir zonas manuales basadas en puntos, polígonos y delimitaciones propias que sirvan tanto para pruebas internas como para ajustes finos sobre zonas automáticas.

**PASO 1** ZoneBuilderStore\
Motor de almacenamiento y gestión de zonas creadas manualmente.

**PASO 2** ZoneBuilderPanel\
Interfaz para crear, renombrar, revisar y gestionar zonas manuales.

**PASO 3** Crear Zona desde Punto Seleccionado\
Conversión de las coordenadas seleccionadas en una zona mínima con identificador único.

**PASO 4** Editor de Polígonos Básico\
Herramienta para dibujar polígonos directamente sobre el mapa.

**PASO 5** Render Persistente de Zonas\
Visualización de zonas manuales como overlays permanentes.

**PASO 6** Validación y Reglas\
Prevención de solapamientos, zonas vacías o incoherentes.

# **FASE 6 — City Builder Automático (Zone Engine)**

Objetivo: generar zonas equilibradas combinando centro, densidad y periferia mediante algoritmos automáticos.

**PASO 1** CenterDensityDetector\
Detección del núcleo comercial por densidad de negocios.

**PASO 2** CenterSlicingEngine\
Segmentación del núcleo en porciones equitativas.

**PASO 3** PeripheryClusteringEngine\
Agrupación de la periferia mediante clustering.

**PASO 4** ZoneAssembler\
Combinación del centro + periferia → zona final.

**PASO 5** ZoneMapView\
Visualización y ajuste de zonas automáticas.

# **FASE 7 — Exportador Avanzado**

Objetivo: generar entregables listos para agentes y supervisores.

**PASO 1** ExportEngine\
Exportaciones: CSV, XLSX, filtrado por zona y por indicadores.

**PASO 2** — ExportTemplates\
Sistema de plantillas preconfiguradas que define estructuras de exportación profesionales para:\
• zona completa\
• lista de oportunidades\
• ruta comercial del agente\
• informe supervisor\
Trabaja encima del ExportEngine y permite exportaciones con un solo clic.

# **FASE 8 — Refinamiento Total**

Objetivo: convertir el motor en una pieza estable, rápida y escalable.

**PASO 1**\
Caching interno, optimización estructural y validación ampliada del núcleo del motor.

**PASO 2**\
Documentación técnica completa y creación del manual operativo del módulo.

**PASO 3**\
Generación de datasets sintéticos de prueba (500, 2000 y 10000 negocios) mediante el generador interno. Preparación del escenario de pruebas para validar rendimiento, integridad y consistencia del módulo con volúmenes crecientes.

**PASO 4**\
Ejecución del TestEngineSuite sobre los datasets generados. Validación de inventario, validación de polígonos, validación de zonas, verificación del cache y análisis de comportamiento bajo carga.

**PASO 5**\
Emisión del Informe Técnico Final del Módulo 1, incluyendo diagnóstico completo, resultados obtenidos en pruebas reales, capturas de ejecución y estado actual del sistema. Certificación formal de estabilidad del motor y autorización para avanzar al Módulo 2.

**MÓDULO 2 — ZONE MAPS PARA AGENTES\**
(La vista profesional de mapa + listado por zona)

**OBJETIVO\**
Dar al agente un mapa operativo perfecto:

- Pins clasificados

- Código interno por negocio

- Estado del negocio (huérfana, sin web, incompleta…)

- Polígono de zona

- Listado sincronizado

**FASES DEL MÓDULO 2:**

**FASE 1 — Visualización Profesional\**

**PASO 1** Carga de zona asignada\
**PASO 2** Mapa Leaflet con pins (colores, categorías, flags)\
**PASO 3** Tooltip con código interno\
**PASO 4** Sidebar con ficha técnica responsiva\
**PASO 5** Polígono de zona, capas activables

**FASE 2 — Exportación\
PASO 1** Exportación de imagen / PDF del mapa\
**PASO 2** Exportación de tabla (CSV / XLSX)\
**PASO 3** Informe para agentes (PDF)

**FASE 3 — Vista Avanzada para supervisores\
PASO 1** Heatmap\
**PASO 2** Pendientes\
**PASO 3** Negocios fuera de zona\
**PASO 4** Ranking por oportunidad

**FASE 4 — Integración con Portal Web Agentes\
PASO 1** Login\
**PASO 2** Control de roles\
**PASO 3** Vista segura solo para su zona\
**PASO 4** Notas rápidas y estados básicos

**MÓDULO 3 — PORTAL WEB DE AGENTES (CAPTACIÓN EN MOVIMIENTO)\**
El agente trabaja desde el móvil:

- Ve negocios

- Ve su zona

- Añade nuevos negocios

- Marca estados

- Agrega notas

- Recolecta datos para central

**FASES DEL MÓDULO**

**FASE 1 — Portal Base\
PASO 1** Login seguro\
**PASO 2** Vista de zona\
**PASO 3** Lista de negocios\
**PASO 4** Fichas con oportunidades (sin web, sin teléfono, huérfanas…)\
**PASO 5** Estados del negocio

**FASE 2 — Captación de nuevos negocios\
PASO 1** Modo “Crear pin de negocio”\
**PASO 2** Click sobre el mapa → formulario\
**PASO 3** Guardar negocio provisional en “Pendiente de validación”\
**PASO 4** Exportación hacia central\
**PASO 5** Validación central → incorporación a base oficial

**FASE 3 — Funciones de productividad\
PASO 1** Notas rápidas\
**PASO 2** Histórico de visitas\
**PASO 3** Marcado de prioridades\
**PASO 4** Filtros (oportunidad, rating, flags)

**MÓDULO 4 — AGENDA INTELIGENTE EN MAPA (INTEGRADO CON AgentBOX)\**
La pieza que convierte al agente en un cirujano:

- Citas en mapa

- Distancia

- Ruta

- Horario

- Estados sincronizados con CRM AgentBOX

**FASES DEL MÓDULO**

**FASE 1 — Infraestructura de Citas\
PASO 1** Modelo Appointment\
**PASO 2** Endpoints API\
**PASO 3** Enlace con entidades de negocio

**FASE 2 — UI (Mapa + Agenda)\
PASO 1** Panel lateral Agenda del día\
**PASO 2** Pines de cita diferenciados\
**PASO 3** Modal de cita\
**PASO 4** Filtros por proximidad, hora, estado

**FASE 3 — Geolocalización + Navegación\
PASO 1** HTML5 Geolocation\
**PASO 2** Distancia aproximada\
**PASO 3** Botón “Navegar” (Google Maps o app)

**FASE 4 — Integración AgentBOX\
PASO 1** Importar citas\
**PASO 2** Actualizar estados\
**PASO 3** Añadir notas post-visita\
**PASO 4** Logs y trazabilidad

**FASE 5 — Evolución (roadmap 1.1)\
PASO 1** Optimización automática de rutas\
**PASO 2** Avisos de proximidad\
**PASO 3** Vista semanal\
**PASO 4** Métricas de desempeño

**REORGANIZACIÓN GENERAL EN FASES GLOBALES**

FASE GLOBAL 1 — Motor GEO (Módulo 1 completo)\
FASE GLOBAL 2 — Zone Maps para agentes (Módulo 2)\
FASE GLOBAL 3 — Portal Web Agentes base (Módulo 3)\
FASE GLOBAL 4 — Agenda Inteligente en Mapa (Módulo 4)\
FASE GLOBAL 5 — Mejoras continuas + Versión Pro

**ESTRUCTURA FINAL POR PRODUCTOS**

PRODUCTO A — GBP EXPRESS (Escritorio – Motor Geo + Zone Engine)\
Incluye Módulo 1 + Módulo 2

PRODUCTO B — PORTAL AGENTES IMPACTO DIRECTO\
Incluye Módulo 3 + Módulo 4

PRODUCTO C — AGENTBOX INTEGRADO\
Conexión CRM + Seguimiento comercial
