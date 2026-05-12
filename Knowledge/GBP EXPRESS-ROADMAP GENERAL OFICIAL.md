**GBP EXPRESS**

**MÓDULO DE GEOANÁLISIS / ZONE ENGINE**

***GBP EXPRESS -Arquitectura escalable***

***Desarrollado por Impacto Directo Digital S.L.U***

**ROADMAP VERSIÓN OFICIAL COMPLETA**

**MÓDULO 1**

**GEOENGINE & CITY BUILDER**

**PROPÓSITO DEL MÓDULO**

El Módulo 1 constituye el motor geomap de GBP Express.\
Es responsable de capturar, procesar, estructurar y transformar grandes volúmenes de datos geográficos de Google Maps en un inventario sólido y explotable, que servirá como base para la creación de zonas, asignación de agentes y generación de mapas operativos.

Este módulo es el núcleo técnico del sistema y garantiza que todo el ecosistema posterior se construya sobre datos consistentes, normalizados y escalables.

**FUNCIONES PRINCIPALES DEL MÓDULO**

Captura de ciudades completas por bloques de URL\
Procesamiento masivo de negocios\
Normalización y deduplicación\
Cálculo de densidades\
Configuración óptima de agentes\
Construcción manual y automática de zonas\
Generación de mapas y estructuras geoespaciales operativas

**FASE 1 — CAPTURA Y PROCESAMIENTO POR URL**

Objetivo\
Interpretar URLs de Google Maps, extraer coordenadas y límites geográficos, capturar negocios reales y generar bloques estructurados que permitan procesar ciudades completas de forma controlada.

**PASO 1 — Backend GEO (Ciudad, Bloque, Negocio)**

Se crea la estructura base del backend geográfico.\
Se definen las entidades fundamentales del sistema:

Ciudad\
Bloque\
Negocio

Se implementa una persistencia local inicial (JSON DB o SQLite provisional) que permite almacenar y recuperar los datos durante el proceso de captura.

Archivos principales:\
CiudadStore.ts\
BloqueStore.ts\
NegocioStore.ts

Se definen las interfaces TypeScript necesarias para garantizar consistencia estructural.

**PASO 2 — Parser de URL de Google Maps**

Se implementa un parser capaz de interpretar URLs de Google Maps.

Funciones:\
Extraer coordenadas cuando la URL contiene formato @lat,long,zoom\
Calcular un bounding box aproximado en función del zoom\
Asociar la URL parseada a un bloque concreto

Archivo principal:\
geo/UrlParser.ts

**PASO 3 — BloqueProcessor (Text Search → Details)**

Se desarrolla el motor de procesamiento de bloques.

Flujo:\
Llamadas a Google Places Text Search o Nearby Search\
Obtención de PlaceID\
Consulta de detalles por negocio\
Normalización de datos\
Almacenamiento en NegocioStore\
Actualización del estado del bloque

Archivo principal:\
geo/BloqueProcessor.ts

**PASO 4 — CityBlocksView (UI de bloques)**

Se implementa la interfaz de usuario para la gestión de bloques de una ciudad.

Funciones:\
Añadir URLs de captura\
Visualizar lista de bloques\
Ver estado de cada bloque\
Procesar bloques individualmente\
Procesar todos los bloques en lote

Pantalla principal:\
CityBlocksView

**PASO 5 — Estado final de Ciudad**

Cuando todos los bloques han sido procesados:

Se calcula el total de negocios capturados\
Se calcula la densidad por bloque\
Se guarda el estado global de la ciudad en CiudadStore

Este estado será la base para el inventario y análisis posterior.

**FASE 2 — INVENTARIO GENERAL DE CIUDAD**

Objetivo\
Transformar los datos capturados en un inventario analizable que permita evaluar calidad, volumen y oportunidades antes de asignar agentes o crear zonas.

**PASO 1 — BusinessIndexEngine**

Se implementa un motor de indexación de negocios.

Funciones:\
Conteo total de negocios\
Resumen por categorías\
Resumen por flags (huérfanas, sin web, sin teléfono, etc.)

Se genera un objeto CitySummary que se almacena en CiudadStore.

Archivo principal:\
geo/CitySummaryEngine.ts

**PASO 2 — CityInventoryView**

Se crea la pantalla de inventario general.

Funciones:\
Visualizar totales\
Mostrar estadísticas\
Aplicar filtros por categoría y flags\
Acceder al listado completo de negocios\
Vista previa de exportación

Pantalla principal:\
CityInventoryView

**FASE 3 — CONFIGURACIÓN DE AGENTES**

Objetivo\
Determinar cuántos agentes son necesarios para cubrir la ciudad y cómo distribuir la carga de trabajo de forma equilibrada.

**PASO 1 — AgentRecommender**

Se desarrolla un motor de recomendación automática de agentes.

Entradas:\
Total de negocios\
Objetivo de negocios por agente

Salida:\
Recomendación del número óptimo de agentes

Archivo principal:\
geo/AgentRecommender.ts

**PASO 2 — AgentConfigView**

Se implementa la interfaz de configuración de agentes.

Funciones:\
Introducir objetivo de negocios por agente\
Visualizar recomendación automática\
Ajustar manualmente el número de agentes\
Confirmar configuración final

Pantalla principal:\
AgentConfigView

**FASE 4 — EXPLORADOR AVANZADO (INSPECTOR MANUAL)**

Objetivo\
Dotar al sistema de un motor interactivo que permita inspeccionar puntos concretos, detectar oportunidades y preparar la construcción manual de zonas.

**PASO 1 — Panel del Zone Inspector**

Se crea un panel de control para activar y desactivar el Inspector.

Funciones:\
Activar modo inspector\
Visualizar datos relevantes del punto seleccionado

**PASO 2 — ZoneInspectorStore**

Se implementa el store global del inspector.

Estados principales:\
enabled\
coords\
resets

Este store controla el comportamiento del inspector en toda la aplicación.

**PASO 3 — OpportunityEngine & OpportunityView**

Se desarrolla un motor preliminar de detección de oportunidades basado en los datos disponibles.

Funciones:\
Analizar flags\
Detectar negocios con potencial\
Visualizar oportunidades

**PASO 4 — Captura de Coordenadas**

Se habilita la captura de coordenadas mediante clic en el mapa.

Flujo:\
Clic en mapa\
Obtención de lat/lng\
Envío al ZoneInspectorStore

**PASO 5 — Marcador Visual Dinámico**

Se implementa un marcador único que se mueve dinámicamente siguiendo los clics del Inspector, facilitando la inspección precisa de ubicaciones.

**FASE 5 — CITY BUILDER MANUAL\
Construcción manual de zonas**

**Objetivo\**
Permitir la creación manual de zonas por parte del usuario, basadas en puntos, polígonos y delimitaciones propias, útiles tanto para pruebas internas como para ajustes finos sobre zonas automáticas.

**PASO 1 — ZoneBuilderStore**

Se implementa el store central para la gestión de zonas manuales.

**Funciones:\**
Almacenar zonas creadas manualmente\
Gestionar identificadores únicos\
Controlar estado, edición y persistencia

**PASO 2 — ZoneBuilderPanel**

Se desarrolla la interfaz de usuario para la gestión de zonas manuales.

**Funciones:\**
Crear nuevas zonas\
Renombrar zonas existentes\
Revisar información de cada zona\
Eliminar o ajustar zonas

**PASO 3 — Crear zona desde punto seleccionado**

Se habilita la creación de una zona mínima a partir de un punto seleccionado en el mapa.

**Flujo:\**
Selección de coordenadas\
Generación de zona base\
Asignación de identificador único

**PASO 4 — Editor de polígonos básico**

Se implementa una herramienta para dibujar polígonos directamente sobre el mapa.

**Funciones:\**
Dibujo libre de polígonos\
Edición básica de vértices\
Visualización en tiempo real

**PASO 5 — Render persistente de zonas**

Las zonas creadas manualmente se renderizan como overlays persistentes sobre el mapa, manteniéndose visibles durante la navegación.

**PASO 6 — Validación y reglas**

Se implementan reglas para asegurar coherencia:

Prevención de solapamientos\
Evitar zonas vacías\
Validación geométrica\
Control de errores de usuario

**FASE 6 — CITY BUILDER AUTOMÁTICO (ZONE ENGINE)**

**Objetivo\**
Generar zonas equilibradas de forma automática combinando centro urbano y periferia mediante algoritmos de densidad y clustering.

**PASO 1 — CenterDensityDetector**

Se desarrolla un motor para detectar el núcleo comercial de la ciudad mediante análisis de densidad de negocios.

**Archivo principal:\**
geo/CenterDensityDetector.ts

**PASO 2 — CenterSlicingEngine**

Se implementa un sistema de segmentación del núcleo central en porciones equitativas, una por agente.

**Archivo principal:\**
geo/CenterSlicingEngine.ts

**PASO 3 — PeripheryClusteringEngine**

Se desarrolla un motor de clustering para agrupar la periferia de la ciudad utilizando algoritmos como k-means o DBSCAN.

**Archivo principal:\**
geo/PeripheryClusterEngine.ts

**PASO 4 — ZoneAssembler**

Se implementa el ensamblador de zonas finales.

**Funciones:\**
Combinar porciones del centro\
Asignar clusters periféricos\
Generar zonas completas y equilibradas

**Archivo principal:\**
geo/ZoneAssembler.ts

**PASO 5 — ZoneMapView**

Se crea la vista de mapa de zonas automáticas.

**Funciones:\**
Visualizar polígonos\
Activar y desactivar capas\
Ver información por zona\
Permitir ajustes básicos

**FASE 7 — EXPORTADOR AVANZADO**

Objetivo\
Generar entregables profesionales listos para agentes y supervisores.

**PASO 1 — ExportEngine**

Se desarrolla el motor de exportación.

**Entradas:\**
Identificador de zona\
Filtros aplicados

**Salidas:\**
Archivos CSV\
Archivos XLSX

**PASO 2 — ExportTemplates**

Se implementa un sistema de plantillas de exportación preconfiguradas.

**Plantillas disponibles:\**
Zona completa\
Lista de oportunidades\
Ruta comercial del agente\
Informe para supervisores

Este sistema opera sobre el ExportEngine y permite exportaciones con un solo clic.

**FASE 8 — REFINAMIENTO TOTAL**

Objetivo\
Convertir el motor en una pieza estable, rápida, documentada y escalable.

**PASO 1 — Optimización interna**

Se realizan tareas de:\
Caching interno\
Optimización estructural\
Validación ampliada del núcleo del motor

**PASO 2 — Documentación técnica**

Se genera la documentación técnica completa del módulo.

Incluye:\
Manual operativo\
Diagramas de arquitectura\
Guías de uso interno

**PASO 3 — Generación de datasets de prueba**

Se crean datasets sintéticos de prueba de:

500 negocios\
2000 negocios\
10000 negocios

Estos datasets se utilizan para validar rendimiento y consistencia.

**PASO 4 — Ejecución del TestEngineSuite**

Se ejecuta la suite de pruebas sobre los datasets generados.

**Validaciones:\**
Inventario\
Polígonos\
Zonas\
Cache\
Comportamiento bajo carga

**PASO 5 — Informe Técnico Final del Módulo 1**

Se emite el informe técnico final del módulo.

Incluye:\
Diagnóstico completo\
Resultados de pruebas reales\
Capturas de ejecución\
Estado final del sistema

Este informe certifica la estabilidad del motor y autoriza formalmente el avance al Módulo 2.

**MÓDULO 2**

**ZONE MAPS PARA AGENTES**

Vista profesional de mapa por zona\
Versión General Ordenada

**PROPÓSITO DEL MÓDULO**

Proporcionar a cada agente un mapa operativo profesional que muestre todos los negocios de su zona con identificación clara, estados visuales y acceso a información técnica, permitiendo planificar y ejecutar visitas de campo con precisión.

El módulo consume datos del motor GEO (Módulo 1) y los representa de forma visual, estructurada y accionable por zonas distribuidas.

**ENTRADAS DEL SISTEMA**

Zona asignada (ID de zona, agente, parámetros internos)\
Lista de negocios de la zona\
Coordenadas geográficas\
Categorías de negocio\
Estado de la ficha GBP\
Datos prácticos del negocio\
Código interno único del sistema (ej. A-0007)

**FASE 1 — VISUALIZACIÓN PROFESIONAL**

**PASO 1 — Carga de zona asignada**

El sistema recibe la zona asignada al agente y prepara el contexto visual y operativo.

Incluye:\
Carga de metadatos de zona\
Asociación de negocios a la zona\
Inicialización del estado de zona activa

Este paso garantiza que el agente solo opere sobre su territorio asignado.

**PASO 2 — Mapa Leaflet con pins**

(colores, categorías, flags)

Se genera un mapa interactivo con Leaflet que representa todos los negocios de la zona.

Incluye:\
Pins geolocalizados exactos\
Colores por categoría o estado\
Flags visuales (huérfana, sin web, etc.)\
Diseño minimalista y profesional

El mapa es la vista principal de trabajo del agente.

**PASO 3 — Tooltip con código interno**

Cada pin incorpora un tooltip ligero que muestra el código interno único del negocio.

Características:\
Visible al pasar el cursor\
Solo identificativo\
No interactivo\
No sustituye a la ficha técnica

Este código permite trazabilidad total entre mapa, listados e informes.

**PASO 4 — Sidebar con ficha técnica responsiva**

Al acceder a la ficha técnica de un negocio desde el mapa, se muestra una vista informativa adaptada automáticamente al dispositivo del agente.

Comportamiento según dispositivo:

– En **ordenador de escritorio y tablet**, la ficha se muestra como un **panel lateral situado a la izquierda del mapa**, manteniendo visible el área cartográfica.\
– En **dispositivos móviles**, la ficha se muestra como un **popup superpuesto** que ocupa aproximadamente la **mitad superior de la pantalla**, conservando el mapa visible en segundo plano.

La ficha técnica incluye información de solo lectura:

– Nombre comercial\
– Dirección\
– Teléfono\
– Web\
– Horario\
– Estado de la ficha GBP\
– Indicadores de oportunidad

La ficha permite una consulta rápida y clara del negocio seleccionado **sin abandonar la vista del mapa** y sin introducir acciones de captación, edición o gestión comercial.

**PASO 5 — Polígono de zona y capas activables**

La zona asignada se representa mediante un polígono visual.

Incluye:\
Polígono delimitador de la zona\
Color corporativo Impacto Directo\
Capas activables/desactivables\
Visibilidad limitada a negocios dentro del polígono

Este paso asegura claridad territorial y evita solapamientos visuales.

**DISEÑO VISUAL DEL MAPA**

Pins sólidos y minimalistas\
Colores coherentes por categoría\
Pins especiales para fichas huérfanas\
Labels discretos para códigos internos\
Polígono de zona en color turquesa Impacto Directo

**VALOR OPERATIVO DE LA FASE**

El agente:\
Visualiza su zona completa\
Identifica negocios por código\
Consulta fichas sin salir del mapa\
Trabaja con precisión territorial

Esta fase convierte el mapa en una herramienta operativa real.

**FASE 2 — EXPORTACIÓN**

**PROPÓSITO DE LA FASE**

Permitir que el agente y los supervisores obtengan entregables profesionales a partir del mapa de zona y su inventario asociado, facilitando el trabajo de campo, la revisión interna y la toma de decisiones.

Las exportaciones reflejan el estado real de la zona en el momento de su generación.

**PASO 1 — Exportación de imagen / PDF del mapa**

El sistema permite exportar el mapa de la zona asignada en formatos visuales.

Incluye:\
Exportación del mapa como imagen (PNG / JPEG)\
Exportación del mapa como PDF\
Formato profesional listo para impresión\
Vista general de la zona con todos los pins visibles

El mapa exportado mantiene coherencia visual con la vista interactiva.

**PASO 2 — Exportación de tabla**

(CSV / XLSX)

Se habilita la exportación de la tabla de negocios de la zona.

Incluye:\
Listado completo de negocios\
Códigos internos\
Estados y categorías\
Datos prácticos del negocio

Formatos disponibles:\
CSV\
Excel (XLSX)

La tabla exportada permite trabajo offline, filtrado externo y seguimiento manual.

**PASO 3 — Informe para agentes (PDF)**

Se genera un informe completo de zona en formato PDF.

Incluye:\
Mapa general de la zona\
Leyenda explicativa de colores y categorías\
Códigos internos visibles\
Tabla de negocios numerados\
Instrucciones operativas básicas para el agente

El informe está pensado para uso en campo y presentación interna.

**VALOR OPERATIVO DE LA FASE**

El agente puede:\
Trabajar sin conexión\
Imprimir mapas y listados\
Planificar visitas de campo\
Compartir información estructurada

Los supervisores obtienen una visión clara y documentada del territorio.

**FASE 3 — VISTA AVANZADA PARA SUPERVISORES**

**PROPÓSITO DE LA FASE**

Proporcionar a supervisores y administradores una visión ampliada y analítica de las zonas, permitiendo evaluar rendimiento, detectar desequilibrios territoriales y priorizar oportunidades.

Esta fase amplía la visualización estándar sin interferir en la operativa diaria del agente.

**PASO 1 — Heatmap**

Se implementa una vista de calor de densidades sobre el mapa.

Permite visualizar:\
Concentración de negocios\
Zonas de alta densidad comercial\
Áreas con mayor potencial

El heatmap facilita decisiones estratégicas de redistribución o refuerzo de agentes.

**PASO 2 — Negocios pendientes**

Se visualizan los negocios pendientes de actuación.

Incluye:\
Negocios no visitados\
Negocios sin seguimiento\
Estados intermedios

Esta vista permite detectar cuellos de botella operativos.

**PASO 3 — Negocios fuera de zona**

Se identifican negocios que quedan fuera de los límites definidos de la zona.

Incluye:\
Visualización diferenciada\
Marcado de excepciones\
Posibles ajustes de zona

Este paso ayuda a depurar delimitaciones y evitar solapamientos.

**PASO 4 — Ranking por oportunidad**

Se genera un ranking de negocios ordenado por nivel de oportunidad.

Criterios posibles:\
Estado de la ficha\
Ausencia de web\
Ausencia de teléfono\
Otros indicadores estratégicos

El ranking permite priorizar acciones comerciales a nivel de supervisión.

**VALOR OPERATIVO DE LA FASE**

El supervisor puede:\
Analizar rendimiento territorial\
Detectar desequilibrios\
Optimizar asignación de recursos\
Tomar decisiones basadas en datos visuales

Esta fase convierte el mapa en una herramienta de análisis estratégico.

**FASE 4 — INTEGRACIÓN CON PORTAL WEB DE AGENTES**

**PROPÓSITO DE LA FASE**

Integrar la vista de mapas de zona con el Portal Web de Agentes, garantizando que cada agente acceda únicamente a su territorio, con autenticación segura y funcionalidades operativas básicas.

Esta fase actúa como puente entre el sistema de escritorio y el entorno web del agente.

**PASO 1 — Login**

Se implementa un sistema de autenticación para agentes.

Incluye:\
Acceso seguro\
Identificación del agente\
Asociación automática con su zona asignada

El agente solo puede acceder a información correspondiente a su territorio.

**PASO 2 — Control de roles**

Se define un sistema básico de roles.

Incluye:\
Agente\
Supervisor\
Administrador

Cada rol determina el nivel de acceso a vistas y funcionalidades.

**PASO 3 — Vista segura solo para su zona**

El portal muestra exclusivamente los datos de la zona asignada al agente autenticado.

Incluye:\
Mapa filtrado por zona\
Negocios limitados al polígono\
Ocultación de información externa

Se garantiza aislamiento total entre agentes.

**PASO 4 — Notas rápidas y estados básicos**

Se habilitan funciones operativas mínimas desde el portal.

Incluye:\
Notas rápidas sobre negocios\
Marcado de estados básicos\
Sincronización con el sistema central

Estas acciones quedan registradas para seguimiento posterior.

**VALOR OPERATIVO DE LA FASE**

El agente puede:\
Acceder desde cualquier dispositivo\
Consultar su mapa de zona\
Añadir notas rápidas\
Actualizar estados básicos

Esta fase prepara el terreno para el **MÓDULO 3 — Portal Web de Agentes (Captación en movimiento)**.

**MÓDULO 3 — PORTAL WEB DE AGENTES**

**Captación en movimiento\
Versión General Ordenada**

**PROPÓSITO DEL MÓDULO**

Permitir que el agente trabaje directamente desde el móvil o tablet mientras está en la calle.

El portal web convierte al agente en un operador activo capaz de:\
Ver su zona\
Visualizar negocios\
Actualizar estados\
Añadir información\
Recolectar datos para el sistema central

Este módulo está diseñado para uso en movilidad, con interfaz ligera y segura.

**FASE 1 — PORTAL BASE**

**PASO 1 — Login seguro**

Se implementa un sistema de autenticación para agentes en el portal web.

Incluye:\
Acceso seguro desde navegador\
Validación de identidad\
Asociación automática del agente con su zona

El agente solo puede acceder a su propio entorno.

**PASO 2 — Vista de zona**

El agente accede a la vista de su zona asignada.

Incluye:\
Mapa de su territorio\
Delimitación visual de la zona\
Negocios visibles solo dentro del polígono

Esta vista es el punto de partida del trabajo diario.

**PASO 3 — Lista de negocios**

Se presenta un listado de todos los negocios de la zona.

Incluye:\
Código interno\
Nombre comercial\
Estado del negocio\
Datos básicos

La lista permite búsqueda y consulta rápida.

**PASO 4 — Fichas con oportunidades**

Cada negocio dispone de una ficha con indicadores de oportunidad.

Incluye:\
Negocios sin web\
Negocios sin teléfono\
Fichas huérfanas\
Otros flags relevantes

La ficha permite detectar oportunidades comerciales en segundos.

**PASO 5 — Estados del negocio**

El agente puede marcar el estado de cada negocio.

Ejemplos de estado:\
Pendiente\
Visitado\
No interesado\
Seguimiento

Los estados se sincronizan con el sistema central.

**VALOR OPERATIVO DE LA FASE**

El agente puede:\
Trabajar desde el móvil\
Consultar su zona\
Visualizar oportunidades\
Actualizar estados en tiempo real

Esta fase convierte el mapa en una herramienta viva de captación.

**FASE 2 — CAPTACIÓN DE NUEVOS NEGOCIOS**

**PROPÓSITO DE LA FASE**

Permitir al agente incorporar nuevos negocios directamente desde el terreno, de forma rápida, estructurada y controlada, garantizando la calidad del dato y su validación central.

Esta fase convierte al agente en una fuente activa de crecimiento del sistema.

**PASO 1 — Modo “Crear pin de negocio”**

Se habilita un modo específico para la creación de nuevos negocios.

Incluye:\
Activación manual del modo\
Indicador visual en el mapa\
Prevención de creación accidental

Este modo separa claramente navegación de captación.

**PASO 2 — Click sobre el mapa → formulario**

Al hacer clic sobre el mapa en modo captación:

Se capturan las coordenadas\
Se abre un formulario ligero

El formulario incluye:\
Nombre del negocio\
Categoría\
Dirección\
Teléfono\
Web (si existe)\
Notas iniciales

El flujo está optimizado para uso móvil.

**PASO 3 — Guardar negocio provisional**

(Pendiente de validación)

El negocio creado se guarda en estado provisional.

Características:\
No se incorpora aún a la base oficial\
Queda marcado como “Pendiente de validación”\
Visible solo para supervisión

Esto evita contaminación de datos.

**PASO 4 — Exportación hacia central**

Los negocios provisionales se envían al sistema central.

Incluye:\
Datos capturados\
Coordenadas\
Agente creador\
Fecha y contexto

El envío puede ser inmediato o por lotes.´

**PASO 5 — Validación central**

→ incorporación a base oficial

Desde el sistema central:

Se revisa el negocio\
Se valida o descarta\
Se normaliza el dato\
Se incorpora a la base oficial

Una vez validado, el negocio aparece en el mapa general y en la zona correspondiente.

**VALOR OPERATIVO DE LA FASE**

El agente puede:\
Captar negocios en tiempo real\
Reducir fricción de entrada de datos\
Aumentar cobertura territorial

El sistema mantiene control y calidad del inventario.

**FASE 3 — FUNCIONES DE PRODUCTIVIDAD**

**PROPÓSITO DE LA FASE**

Optimizar el trabajo diario del agente en movilidad, permitiéndole organizar prioridades, registrar actividad y mantener un histórico operativo que facilite el seguimiento comercial y la toma de decisiones.

Esta fase no introduce captación nueva, sino eficiencia y control del trabajo realizado.

**PASO 1 — Notas rápidas**

El agente puede añadir notas rápidas asociadas a cada negocio.

Características:\
Entrada de texto ligera\
Uso en campo\
Asociación directa al negocio y al agente

Las notas se sincronizan con el sistema central y quedan registradas para seguimiento.

**PASO 2 — Histórico de visitas**

Se registra el histórico de visitas realizadas por el agente.

Incluye:\
Fecha y hora\
Negocio visitado\
Estado resultante\
Notas asociadas

El histórico permite evaluar actividad y trazabilidad.

**PASO 3 — Marcado de prioridades**

El agente puede marcar negocios como prioritarios.

Ejemplos:\
Alta prioridad\
Seguimiento\
Oportunidad clara

Estas marcas ayudan a planificar recorridos y acciones futuras.

**PASO 4 — Filtros**

(oportunidad, rating, flags)

Se incorporan filtros avanzados sobre el listado de negocios.

Permiten filtrar por:\
Nivel de oportunidad\
Rating\
Flags específicos\
Estado del negocio

Los filtros mejoran la toma de decisiones en campo.

**VALOR OPERATIVO DE LA FASE**

El agente puede:\
Trabajar con mayor foco\
Priorizar acciones\
Registrar actividad de forma estructurada\
Mejorar resultados comerciales

Esta fase consolida el portal como herramienta profesional diaria.

**MÓDULO 4 — AGENDA INTELIGENTE EN MAPA**

**Portal Web de Agentes — Integrado con AgentBOX\
Versión General Ordenada**

**PROPÓSITO DEL MÓDULO**

Convertir al agente en un operador de alta precisión en campo, integrando citas, mapa, tiempo y distancia en una única vista operativa.

El módulo permite al agente:\
Ver sus citas del día directamente sobre el mapa\
Visualizar hora, prioridad, distancia y ruta\
Reorganizar su jornada según territorio y compromisos\
Trabajar con trazabilidad total integrada en AgentBOX

**FASE 1 — INFRAESTRUCTURA DE CITAS**

**PASO 1 — Modelo Appointment**

Se define la entidad “Cita” como núcleo del módulo.

Incluye campos:\
id_cita\
id_agente\
id_negocio\
fecha_hora_inicio\
fecha_hora_fin (opcional)\
estado (pendiente, confirmada, en curso, realizada, no presentado, reprogramada)\
tipo (visita, llamada in situ, presentación, cierre)\
notas_previas\
notas_post_visita

Esta entidad se integra con el modelo de negocio existente.

**PASO 2 — Endpoints API**

Se implementan los endpoints necesarios para la gestión de citas.

Incluye:\
GET /agent/:id/appointments?date=\
PATCH /appointments/:id/status\
PATCH /appointments/:id/reschedule\
POST /appointments/:id/notes

Los endpoints están protegidos por autenticación y validación de agente.

**PASO 3 — Enlace con entidades de negocio**

Cada cita se vincula a un negocio existente.

Incluye:\
Coordenadas\
Dirección\
Nombre comercial\
Enlace a AgentBOX (contacto/cuenta)

Esto permite renderizar citas directamente en el mapa.

**VALOR OPERATIVO DE LA FASE**

Se establece la base técnica que permite:\
Crear\
Consultar\
Actualizar\
Sincronizar citas

Todo con trazabilidad centralizada.

**FASE 2 — UI (MAPA + AGENDA)**

**PASO 1 — Panel lateral “Agenda del día”**

Se implementa un panel lateral con la agenda del día del agente.

Incluye:\
Lista de citas ordenadas por hora\
Indicadores de estado\
Selector de fecha (por defecto “Hoy”)

El panel está sincronizado con el mapa.

**PASO 2 — Pines de cita diferenciados**

Las citas se representan en el mapa con pines diferenciados.

Incluye:\
Distinción visual entre pines de prospección y pines de cita\
Colores y formas específicas\
Indicadores de urgencia o vencimiento

Esto permite identificar rápidamente compromisos frente a oportunidades.

**PASO 3 — Modal de cita**

Al seleccionar una cita se abre un modal con información detallada.

Incluye:\
Nombre del negocio\
Hora de la cita\
Estado\
Distancia estimada\
Botón “Navegar”\
Acceso a ficha completa

**PASO 4 — Filtros por proximidad, hora y estado**

Se habilitan filtros sobre la agenda.

Permiten:\
Ver solo citas próximas\
Filtrar por estado\
Ordenar por cercanía o franja horaria

Los filtros optimizan la planificación diaria.

**VALOR OPERATIVO DE LA FASE**

El agente puede:\
Planificar su día visualmente\
Alternar entre mapa y agenda\
Reducir tiempos muertos\
Tomar decisiones en tiempo real

**FASE 3 — GEOLOCALIZACIÓN Y NAVEGACIÓN**

**PROPÓSITO DE LA FASE**

Proporcionar al agente información contextual en tiempo real sobre su ubicación, distancia a citas y acceso directo a navegación, optimizando desplazamientos y tiempos de visita.

**PASO 1 — HTML5 Geolocation**

El portal solicita permiso al agente para obtener su ubicación actual mediante la API de geolocalización del navegador.

Incluye:\
Obtención de latitud y longitud\
Gestión de permisos\
Uso exclusivo durante la sesión activa

La ubicación se utiliza solo con fines operativos.

**PASO 2 — Distancia aproximada**

Se calcula la distancia aproximada entre la ubicación actual del agente y cada cita.

Características:\
Cálculo simple en línea recta\
Visualización en kilómetros\
Actualización periódica

La distancia permite priorizar visitas cercanas.

**PASO 3 — Botón “Navegar”**

Se incorpora un botón de navegación directa.

Función:\
Abrir Google Maps u otra app de mapas\
Origen: ubicación actual del agente\
Destino: coordenadas del negocio

Esto facilita desplazamientos sin fricción.

**VALOR OPERATIVO DE LA FASE**

El agente puede:\
Ubicarse en tiempo real\
Evaluar distancias rápidamente\
Iniciar navegación con un solo clic

**FASE 4 — INTEGRACIÓN CON AGENTBOX**

**PROPÓSITO DE LA FASE**

Sincronizar completamente la agenda del agente con el CRM AgentBOX, garantizando trazabilidad, control y coherencia entre campo y central.

**PASO 1 — Importar citas**

El sistema importa automáticamente las citas del agente desde AgentBOX.

Incluye:\
Citas del día\
Datos básicos del negocio\
Estado actual

Solo se importan citas del agente autenticado.

**PASO 2 — Actualizar estados**

Los cambios de estado realizados por el agente se envían a AgentBOX.

Ejemplos:\
Pendiente → En curso\
En curso → Realizada\
Reprogramada

Cada cambio queda registrado en el CRM.

**PASO 3 — Añadir notas post-visita**

El agente puede añadir notas tras la visita.

Incluye:\
Notas rápidas\
Observaciones comerciales\
Incidencias

Las notas se sincronizan con la ficha del negocio en AgentBOX.

**PASO 4 — Logs y trazabilidad**

Se genera un registro de eventos para cada acción relevante.

Incluye:\
Cambio de estado\
Reprogramaciones\
Notas añadidas

Los logs permiten auditoría interna.

**VALOR OPERATIVO DE LA FASE**

La empresa obtiene:\
Seguimiento real del trabajo en campo\
Histórico fiable de visitas\
Control de actividad por agente

**FASE 5 — EVOLUCIÓN (ROADMAP 1.1)**

**PROPÓSITO DE LA FASE**

Dejar prevista la evolución futura del módulo sin afectar a la versión inicial.

**PASO 1 — Optimización automática de rutas**

Se prevé la optimización de rutas con múltiples citas.

Objetivo:\
Reducir desplazamientos\
Maximizar visitas

**PASO 2 — Avisos de proximidad**

El sistema podrá generar avisos cuando el agente esté cerca de una cita pendiente.

Ejemplo:\
“Estás a 300 m de tu próxima cita”.

**PASO 3 — Vista semanal**

Se prevé una vista de agenda semanal o mensual integrada en el mapa.

**PASO 4 — Métricas de desempeño**

Se incorporarán métricas visuales para el agente.

Ejemplos:\
Citas realizadas vs programadas\
Tiempos medios\
Rendimiento diario

** NORMA GENERAL DE EJECUCIÓN, TRAZABILIDAD Y CIERRE DE BLOQUES Y FASES

A partir de esta fase, todo bloque y toda fase del proyecto deberán ejecutarse bajo una secuencia operativa obligatoria de control técnico, documental y trazabilidad Git. Ningún bloque ni ninguna fase se considerarán cerrados por el mero hecho de haber redactado contenido, creado archivos o completado una parte funcional. El cierre solo será válido cuando se hayan cumplido todos los requisitos de validación, documentación, versionado y restauración definidos en esta norma.

** 1. Documentos obligatorios por bloque

Antes de iniciar cualquier bloque deberá existir obligatoriamente un documento de planificación específico del bloque.

Documento obligatorio de apertura de bloque:
Plan de Desarrollo de Bloque

Este documento deberá incluir como mínimo:
Código y nombre del bloque
Objetivo técnico y operativo
Alcance exacto del bloque
Archivos que se crearán o modificarán con su ruta exacta
Función de cada archivo dentro del sistema
Dependencias técnicas y documentales
Criterios de validación del bloque
Riesgos o restricciones si los hubiera

Al cierre de cada bloque deberá emitirse obligatoriamente un documento de cierre técnico.

Documento obligatorio de cierre de bloque:
Infomap de Cierre de Bloque

Este documento deberá recoger como mínimo:
Resumen real de lo implementado
Archivos creados o modificados
Verificaciones realizadas
Resultado real de tests, comprobaciones o validaciones aplicables
Estado final del bloque
Nombre exacto de la rama de restauración creada
Commit real asociado al cierre, cuando corresponda
Observaciones operativas necesarias para el siguiente bloque

** 2. Documento obligatorio al cierre de fase

Al cierre de cada fase deberá emitirse obligatoriamente un documento de cierre de fase.

Documento obligatorio de cierre de fase:
Infomap de Cierre de Fase

Este documento deberá recoger como mínimo:
Resumen consolidado de todos los bloques de la fase
Estado final real de la fase
Relación de entregables producidos
Resultado de validaciones globales
Rama oficial de restauración de la fase
Commit o commits de referencia del hito cerrado
Condiciones de apertura de la siguiente fase

** 3. Secuencia obligatoria de trabajo por bloque

La secuencia obligatoria de ejecución de cada bloque será la siguiente:

Primero, redacción y validación del Plan de Desarrollo de Bloque

Segundo, ejecución técnica o documental del bloque conforme al plan aprobado

Tercero, verificación de los archivos creados o modificados

Cuarto, ejecución de tests, comprobaciones o validaciones aplicables al bloque

Quinto, revisión del estado de Git y confirmación exacta de los cambios realizados

Sexto, commit del bloque con mensaje claro, coherente y trazable

Séptimo, push de la rama de trabajo al remoto

Octavo, creación de la rama de restauración del bloque como hito recuperable

Noveno, verificación de la rama de restauración y obtención del commit real asociado

Décimo, redacción del Infomap de Cierre de Bloque con datos reales, nunca estimados ni supuestos

Ningún Infomap de cierre podrá redactarse antes de haber terminado la verificación real de Git, del commit y de la rama de restauración.

** 4. Secuencia obligatoria de cierre de fase

La secuencia obligatoria de cierre de cada fase será la siguiente:

Primero, comprobación de que todos los bloques de la fase cuentan con su Plan de Desarrollo de Bloque y su Infomap de Cierre de Bloque correspondiente

Segundo, verificación de que todos los bloques aplicables han sido comprobados y que sus tests o validaciones han sido superados

Tercero, revisión global del estado del repositorio y confirmación de limpieza o estado controlado

Cuarto, creación de la rama de restauración de fase como hito oficial recuperable

Quinto, verificación de dicha rama y del commit asociado

Sexto, redacción del Infomap de Cierre de Fase con los datos reales del cierre

Séptimo, apertura de la nueva fase desde una base ya cerrada, verificada y restaurable

** 5. Norma de commit y trazabilidad Git

Todo bloque con cambios efectivos en repositorio deberá quedar reflejado mediante commit trazable.

No se considerará un bloque correctamente cerrado si:
No existe commit identificable del trabajo realizado
No se ha verificado el estado de la rama
No se ha realizado push de la rama de trabajo cuando proceda
No se ha creado la rama de restauración correspondiente
No se ha documentado el commit real en el cierre técnico cuando aplique

Los mensajes de commit deberán ser claros, técnicos y coherentes con el contenido real del cambio.

** 6. Norma de ramas de restauración

Cada bloque cerrado deberá dejar una rama de restauración identificable por bloque y fase.

Cada fase cerrada deberá dejar una rama de restauración identificable por fase.

Estas ramas tendrán función de hito recuperable oficial del sistema y deberán verificarse antes de dar por cerrado el bloque o la fase.

La rama de restauración no es opcional. Forma parte del cierre técnico obligatorio.

** 7. Criterio oficial de cierre

Un bloque o una fase no se considerarán cerrados hasta que se haya completado todo lo siguiente:

Plan correspondiente redactado y validado cuando aplique
Trabajo ejecutado
Archivos verificados
Tests o comprobaciones realizados con resultado satisfactorio cuando aplique
Estado Git revisado
Commit realizado cuando corresponda
Push realizado cuando corresponda
Rama de restauración creada
Rama de restauración verificada
Infomap de cierre redactado con datos reales del cierre

Solo tras completar esa secuencia podrá declararse oficialmente cerrado un bloque o una fase.

** 8. Aplicación de la norma

Esta norma tendrá carácter obligatorio para todos los bloques y fases del proyecto a partir de su incorporación al Roadmap General. Cualquier excepción deberá ser explícitamente aprobada y documentada.