**GBP EXPRESS – CITY SCANNER Y ZONE ENGINE\**

**MÓDULO 1 — GEO ENGINE & CITY BUILDER\
FASE 4 — Explorador Avanzado de Ciudad\
PASO 2 — ZoneInspectorView (Inspección avanzada: listado de negocios por zona)**

**Tipo:**\
Paso simple (1 archivo)

Este paso expande el MapZoneView que acabamos de construir.\
Ahora necesitamos una herramienta para **inspeccionar en detalle** una zona concreta:

- Ver su lista de negocios

- Ver flags de cada negocio

- Ver rating

- Ver si es huérfana, sin teléfono, sin web, etc.

- Ordenar los negocios

- Permitir que el usuario identifique oportunidades rápidamente

Este módulo será clave para:

- Equipos de auditoría

- Agentes que analizan su zona

- Backoffice de Impacto Directo

- Próxima integración con CRM ClaveBox

**====================================================\
OBJETIVO DEL PASO 2**

Crear una pantalla:

**ZoneInspectorView.tsx**\
ubicada en:

apps/desktop/src/screens/ZoneInspectorView.tsx

Esta UI recibirá:

- idZona seleccionada

- O bien mostrará selector de zona

Y mostrará:

- Resumen de zona (stats)

- Tabla/listado de negocios

- Banderas de oportunidad

- Rating promedio

- Total de negocios

- Totales de flags

Se integrará con:

ZoneStatsEngine\
y\
ZoneBuilder\
desde donde obtendremos los datos.

**====================================================\
FUNCIONES QUE SE IMPLEMENTARÁN**

**1. Cargar zonas con estadísticas**

Con:

const stats = ZoneStatsEngine.generarStats("C-DEFAULT", 5)

**2. Selector de zona**

Un \<select\> simple:

\<select onChange={...}\>

\<option value="Z-1"\>Z-1\</option\>

...

\</select\>

**3. Obtener negocios reales de la zona**

Usamos:

const zonas = ZoneBuilder.generarZonasDetalladas("C-DEFAULT", 5)

Aquí sí vienen los negocios completos.

**4. Mostrar la lista de negocios**

Una tabla simple con columnas:

- Nombre

- Dirección

- Teléfono

- Web

- Rating

- Flags (huérfana / sin teléfono / sin web / sin horario)

**5. Colorear filas según oportunidad**

Ejemplo:

- Sin teléfono → amarilla

- Sin web → naranja

- Huérfana → roja

**6. Seleccionar un negocio para mostrarlo en el mapa**

(No se implementa en este paso: se deja preparado para enlazar en PASO 3.)

**====================================================\
ARCHIVO DEL PASO**

**Nuevo archivo:**\
ZoneInspectorView.tsx

Después añadiremos:

**Ruta nueva:**\
/zone-inspector
