**GBP EXPRESS – CITY SCANNER Y ZONE ENGINE**

**MÓDULO 1 — GEO ENGINE & CITY BUILDER\
FASE 4 — Explorador Avanzado\
PASO 5 — Marcador Visual en Punto Seleccionado (Zone Inspector)\
(Render dinámico de un único marcador que sigue el clic del agente)**

**Tipo:\**
Paso simple con 1 archivo principal modificado:

GbpMapView.tsx → creación y actualización de un marcador único asociado al punto seleccionado

Con esto conseguimos algo clave:\
El agente no solo ve números de coordenadas, sino un marcador visual claro en el mapa que:

• Indica exactamente dónde ha clicado\
• Se reposiciona en tiempo real con cada nuevo clic\
• Sirve como referencia visual para construir zonas y explicar al agente qué parte del mapa está trabajando

**OBJETIVO DEL PASO 5**

Dotar al Zone Inspector de feedback visual inmediato mediante un marcador Leaflet que:

• Se cree al primer clic cuando el Inspector está activo\
• Se mueva a la nueva posición en clics posteriores\
• No genere duplicados ni ensucie el mapa con múltiples marcadores residuales

**ARCHIVOS DEL PASO**

Archivo principal:

apps/desktop/src/components/GbpMapView.tsx

Cambios añadidos:

• Importación de Leaflet: import L from "leaflet"\
• Uso de una referencia global mínima (window.\_\_zoneInspectorMarker) para almacenar el marcador único del Inspector\
• Lógica acoplada al mismo listener de clic del Paso 4:

– Si no existe marcador, se crea:\
window.\_\_zoneInspectorMarker = L.marker(\[lat, lng\]).addTo(map)

– Si ya existe, se actualiza:\
window.\_\_zoneInspectorMarker.setLatLng(\[lat, lng\])

**FUNCIONAMIENTO DEL PASO (resumen)**

1.  El mapa ya captura coordenadas gracias al Paso 4.

2.  En el mismo handler del clic en GbpMapView, tras setCoords({ lat, lng }) se ejecuta la lógica del marcador:

> • Comprueba si window.\_\_zoneInspectorMarker existe.\
> • Si no existe, crea un nuevo L.marker(\[lat, lng\]) y lo añade al mapa.\
> • Si existe, reposiciona el marcador a las nuevas coordenadas.

3.  Solo hay un marcador del Zone Inspector en todo momento.

4.  Cada clic, con el Inspector activado, actualiza a la vez:

> • El store (coordenadas numéricas)\
> • El mapa (marcador visual)

5.  El ciclo de vida del mapa (createGbpMap / destroyGbpMap) se mantiene intacto; no se altera la gestión general de Leaflet.

**RESULTADO FINAL DEL PASO 5**

Tu agente, al usar el Zone Inspector, podrá:

• Ver un marcador claro en el punto exacto donde ha clicado\
• Reubicar ese marcador tantas veces como quiera simplemente haciendo nuevos clics\
• Alinear lo que ve en el panel (lat/lng) con lo que ve en el mapa\
• Trabajar con mucha más confianza al definir zonas, subzonas y áreas de trabajo

En resumen: el mapa deja de ser una simple cuadrícula de coordenadas y se convierte en una herramienta visual precisa donde cada selección del agente queda claramente marcada y lista para ser convertida en una zona operativa del City Builder.
