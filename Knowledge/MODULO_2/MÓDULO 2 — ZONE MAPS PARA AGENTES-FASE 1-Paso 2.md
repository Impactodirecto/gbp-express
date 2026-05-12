**GBP EXPRESS**

**CITY SCANNER Y CITY ENGINE**

**\
MÓDULO 2 — ZONE MAPS PARA AGENTES\**

**FASE 1 — Visualización Profesional\**

**PASO 2 — Mapa Leaflet con pins (colores, categorías, flags)**

**TIPO\**
Paso funcional con foco en visualización profesional y codificación visual avanzada.

**OBJETIVO DEL PASO 2\**
Representar cada negocio en el mapa con un pin personalizado que indique, de forma visual e inmediata:

• categoría\
• estado operativo\
• criticidad\
• flags internos del sistema (huérfana, incompleta, sin web, sin teléfono…)

Este paso convierte el mapa en una herramienta de diagnóstico instantáneo para agentes.

**FUNCIONALIDAD PRINCIPAL**

1.  Render de pins con color dinámico\
    Cada negocio recibe un color en función de su categoría o estado.\
    Ejemplos operativos:

• rojo → crítica (sin web, sin teléfono, rating bajo)\
• amarillo → incompleta\
• verde → ficha correcta\
• azul → categoría especial (profesionales, servicios públicos…)\
• morado → negocios marcados por supervisor

El sistema debe aceptar ampliaciones futuras del código de colores.

2.  Flags internos por iconografía o variaciones del pin\
    Se deberán representar visualmente estados especiales:

• negocios huérfanos\
• duplicados\
• inconsistentes\
• altos potenciales\
• negocios con reciente caída de rating

Esto permite priorizar el trabajo del agente sin abrir la ficha completa.

3.  Sincronización con el inventario de zona\
    Los pins solamente se muestran para negocios pertenecientes a la zona cargada en el PASO 1.

4.  Comportamiento interactivo básico\
    Cada pin debe reaccionar a:

• hover → mostrar tooltip (Paso 3)\
• click → abrir sidebar (Paso 4)\
• selección → resaltar pin activo

Estas interacciones preparan la navegación profesional por zona.

5.  Integración con capas visuales\
    El render del mapa debe aceptar capas activables en PASO 5, tales como:

• polígono de zona\
• calor por densidad\
• clusters opcionales\
• indicadores especiales

**INTEGRACIONES**

• ZoneStore → provee la lista filtrada de negocios\
• GbpMapView → componente que renderiza Leaflet\
• MapSettingsContext → estado visual global del mapa\
• TooltipEngine (Paso 3) → muestra códigos internos\
• SidebarTechPanel (Paso 4) → abre ficha técnica del negocio

**INDICE DE SUBPASOS:**

**SUBPASO 2.1\**
Definición del modelo de colores y flags de negocio\
(archivo: BusinessVisualModel.ts)

**SUBPASO 2.2\**
Extensión del motor Leaflet para crear pins dinámicos\
(archivo: actualización de GbpLeafletManager.ts → createBusinessPin)

**SUBPASO 2.3\**
Renderizado de pins en el mapa al cargar una zona\
(integración directa con updateActiveZone)

**SUBPASO 2.4\**
Gestión de estado visual (hover, selección, resalte)\
(archivo: nueva lógica en GbpLeafletManager.ts)

**SUBPASO 2.5\**
Sincronización mapa ↔ listado basado en pin activo\
(archivo: integración con zoneViewStore)

**SUBPASO 2.1**

Definición del modelo visual de negocio\
Este subpaso establece un modelo único para determinar cómo se representa visualmente un negocio en el mapa profesional del agente.

El objetivo es garantizar coherencia visual y permitir que, a simple vista, el agente pueda distinguir:

• negocios críticos\
• negocios incompletos\
• negocios huérfanos\
• negocios sin web\
• negocios sin teléfono\
• negocios en buen estado\
• negocios especiales o supervisados

El modelo define:

• color principal del pin\
• color de borde o sombra si aplica\
• flag opcional para iconografía adicional\
• reglas visuales que pueden ampliarse en el futuro

Este archivo se convierte en la referencia central para todas las decisiones gráficas.

**SUBPASO 2.2**

Extensión del motor Leaflet para generar pins dinámicos\
Este subpaso amplía el motor GbpLeafletManager para generar pins totalmente personalizados en función del estado del negocio.

Los objetivos principales son:

• asignar colores dinámicos proporcionados por BusinessVisualModel\
• renderizar iconos o flags distintivos según el estado del negocio\
• asegurar compatibilidad con Leaflet y con futuras capas visuales\
• permitir que pins y capas respondan al cambio de zonas\
• crear una base sólida para tooltips, selección y sidebar

Este subpaso introduce el método createBusinessPin, utilizado desde updateActiveZone para colocar los negocios en el mapa.

La implementación no solo gestiona la creación de pins, sino también:

• su estilo\
• su iconografía\
• su relación con el store de zona\
• el reseteo al cambiar de zona

**SUBPASO 2.3**

En este subpaso se implementa la sincronización automática entre la zona activa del agente y el renderizado de pins en el mapa.

El objetivo es garantizar que cualquier cambio de zona asignada provoque un refresco limpio y coherente del mapa, eliminando los pins anteriores y dibujando únicamente los negocios correspondientes a la nueva zona.

La responsabilidad de esta sincronización se sitúa en la capa de vista contenedora del mapa, manteniendo el motor Leaflet desacoplado de estados globales.

Las acciones realizadas en este subpaso son:

Suscripción del componente de mapa a los cambios de zona activa\
Detección de cambio efectivo de zona\
Limpieza completa de pins previos\
Renderizado inmediato de los negocios de la nueva zona\
Garantía de consistencia visual entre zona, mapa y estado interno

Este subpaso no introduce nuevas lógicas visuales ni estados interactivos. Su función es estrictamente sincronizar datos de zona con representación cartográfica.

Con esta implementación, el mapa del agente pasa a comportarse como una vista reactiva profesional alineada con el flujo de datos del sistema.

**SUBPASO 2.4**

Estados visuales de negocio (hover y selección)

En este subpaso se incorporan estados visuales básicos de interacción sobre los pins de negocio en el mapa.

El objetivo es permitir que un negocio pueda responder visualmente al hover y a la selección, preparando el terreno para la sincronización con listados y paneles laterales en pasos posteriores.

Los estados implementados son:

Estado hover\
Realce visual temporal del pin al pasar el cursor.

Estado selección\
Marcado persistente del pin seleccionado hasta que se cambie o se limpie la selección.

La lógica de estados se gestiona desde el motor Leaflet, manteniendo la vista desacoplada y sin introducir dependencias con componentes UI externos.

Este subpaso no incluye todavía sincronización con listados ni apertura de paneles. Únicamente establece la base visual y técnica de interacción profesional sobre el mapa.

**SUBPASO 2.5**

Sincronización mapa ↔ listado

En este subpaso se implementa la sincronización bidireccional entre el mapa y el listado de negocios.

El objetivo es que mapa y listado representen siempre el mismo estado operativo:\
al seleccionar un negocio en el mapa se refleja en el listado,\
al seleccionar un negocio en el listado se resalta en el mapa.

La sincronización se basa en un identificador único de negocio y un estado compartido de selección, sin acoplar la lógica del motor Leaflet a componentes de interfaz.

Este subpaso no introduce aún acciones comerciales ni edición de datos. Únicamente garantiza coherencia visual y funcional entre ambas vistas.

**ESTADO FINAL DEL PASO 2\
El mapa mostrará:**

• todos los negocios de la zona\
• pins coloreados según categoría o estado\
• flags visuales que indican oportunidades\
• comportamiento interactivo mínimo operativo\
• arquitectura lista para tooltips y sidebar profesional

A partir de este punto, el agente puede:\
interpretar visualmente la zona, priorizar negocios y entender el estado general sin necesidad de abrir listados.
