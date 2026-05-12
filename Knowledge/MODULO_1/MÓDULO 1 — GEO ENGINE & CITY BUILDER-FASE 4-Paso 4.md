**GBP EXPRESS – CITY SCANNER Y ZONE ENGINE**

**MÓDULO 1 — GEO ENGINE & CITY BUILDER\
FASE 4 — Explorador Avanzado\
PASO 4 — Captura de Coordenadas en Mapa (Zone Inspector)\
(Clic en mapa y envío de lat/lng al store)**

**Tipo:\**
Paso simple con 1 archivo principal modificado:

GbpMapView.tsx → integración del listener de clic y conexión con el Zone Inspector Store

Con esto conseguimos algo clave:\
Cada vez que el agente hace clic en el mapa con el Zone Inspector activado, el sistema captura las coordenadas exactas (latitud y longitud) y las deja disponibles de inmediato para:

• Mostrar la posición numérica en el panel del inspector\
• Alimentar futuros generadores de zonas y polígonos\
• Vincular el punto a datos de negocio o a estructuras de zona

**OBJETIVO DEL PASO 4**

Crear el esqueleto funcional mínimo que permita al City Builder “entender” dónde está clicando el agente, capturando con precisión:

• lat\
• lng

y enviando estos datos al store del Zone Inspector para que el resto de módulos (panel, generador de zonas, exportadores) puedan trabajar sobre un punto de referencia común.

**ARCHIVOS DEL PASO**

**Archivo principal:**

apps/desktop/src/components/GbpMapView.tsx\
Incorporación de:

• Obtención del mapa activo mediante getGbpMap()\
• Registro de listener map.on("click", handler)\
• Lectura de lat/lng desde e.latlng\
• Envío al store: setCoords({ lat, lng })\
• Respeto completo al ciclo de vida existente (createGbpMap / destroyGbpMap)

**FUNCIONAMIENTO DEL PASO (resumen)**

1.  Al montar GbpMapView, se invoca createGbpMap(mapId, { hideGooglePopups }).

2.  Se obtiene la instancia Leaflet mediante getGbpMap().

3.  Se registra un listener de clic sobre el mapa.

4.  Cada clic ejecuta:

> • Consulta del estado del Zone Inspector: enabled\
> • Si no está activo, no hace nada (salida inmediata).\
> • Si está activo, lee e.latlng.lat y e.latlng.lng.\
> • Llama a useZoneInspectorStore.getState().setCoords({ lat, lng }).

5.  El store queda actualizado con las últimas coordenadas seleccionadas.

6.  Al desmontar el componente, se ejecuta destroyGbpMap() para limpiar correctamente el mapa.

**RESULTADO FINAL DEL PASO 4**

Tu agente, con el Zone Inspector activado, podrá:

• Hacer clic en cualquier punto del mapa\
• Capturar la latitud y longitud exactas de ese punto\
• Disponer de esas coordenadas en el panel y en la lógica interna\
• Usar ese punto como base para construir zonas, subzonas y polígonos más adelante

En resumen: el sistema deja de ser un mapa “solo visual” y empieza a comportarse como un motor de coordenadas listo para construir ciudad sobre él.
