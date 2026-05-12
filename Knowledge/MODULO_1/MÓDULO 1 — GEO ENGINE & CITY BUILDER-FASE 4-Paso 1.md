**GBP EXPRESS – CITY SCANNER Y ZONE ENGINE\**

**MÓDULO 1 — GEO ENGINE & CITY BUILDER\
FASE 4 — Explorador Avanzado de Ciudad (Visualización y Mapas)\
PASO 1 — MapZoneView (UI para visualizar zonas y estadísticas en el mapa)**

**Tipo:**\
Paso simple (1 archivo)

**Objetivo del PASO 1:**\
Crear la interfaz que permitirá visualizar sobre el mapa:

- La rejilla de zonas (polígonos)

- Estadísticas por zona (color, densidad, número de negocios)

- Un panel lateral donde ver datos detallados de cada zona

- Función de selección: clic en zona → muestra estadísticas completas

- Base para futuras capas (agentes, rutas, calor, etc.)

Esta vista será el **cerebro visual** de todo el proyecto.

**FUNCIONES QUE SE IMPLEMENTARÁN**

**1. Renderizar el mapa Leaflet**

Ya existe GbpMapView que usaremos como base.

Esta nueva UI deberá:

- Importar GbpMapView

- Instanciarlo

- Cargar polígonos encima

**2. Dibujar polígonos de zonas**

A partir de los datos producidos por GridEngine.generarGrid():

Cada zona se dibuja como un rectángulo:

\[

\[latMin, lngMin\],

\[latMin, lngMax\],

\[latMax, lngMax\],

\[latMax, lngMin\]

\]

Se colorea según:

- Número de negocios

- Para versión inicial: escala simple (verde → rojo)

**3. Panel lateral de datos**

Debe mostrar:

- ID de zona

- Total de negocios

- Flags (huérfanas, sin teléfono, etc.)

- Rating promedio

Se llena al hacer clic en un polígono.

**4. Carga dinámica**

Al entrar en la vista:

const zonas = ZoneStatsEngine.generarStats("C-DEFAULT")

Estas zonas alimentan tanto:

- El mapa (polígonos)

- El panel lateral (información textual)

**ARCHIVOS DEL PASO**

**Nuevo archivo necesario:**

apps/desktop/src/screens/MapZoneView.tsx

**Modificación del router:**

Añadir ruta:

/zones

(No lo hacemos ahora, será al terminar el archivo.)

**RESULTADO FINAL DEL PASO 1**

Después de este paso, el sistema podrá:

- Mostrar visualmente la segmentación geográfica

- Hacer clic en cualquier zona para ver detalles

- Analizar densidad y oportunidades por zona

- Servir como interfaz base para los agentes en la futura versión web
