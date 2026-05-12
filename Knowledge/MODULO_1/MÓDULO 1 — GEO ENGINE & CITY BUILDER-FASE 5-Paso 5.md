**GBP EXPRESS – CITY SCANNER Y CITY BUILDER**

**\
MÓDULO 1 — GEO ENGINE & CITY BUILDER\
FASE 5 — City Builder Manual\
PASO 5 — Render Persistente de Zonas**

**TIPO\**
Implementación visual permanente de las zonas manuales creadas y almacenadas en el sistema.\
Este paso convierte la información del ZoneBuilderStore en elementos gráficos fijos sobre el mapa.

**OBJETIVO DEL PASO 5\**
Mostrar en el mapa, de forma clara y estable, todas las zonas que el usuario haya creado manualmente, ya sean de tipo:

• point-zone (zona nacida de un punto)\
• polygon-zone (zona creada mediante el editor del Paso 4)

El objetivo final es que el usuario pueda visualizar las zonas en todo momento, independientemente del modo en que fueron creadas.

A partir de aquí, el mapa comienza a adquirir la estructura visual de un “City Builder”, no solo una herramienta de inspección.

**FUNCIONALIDAD PRINCIPAL\**
Esta capa de renderizado debe cumplir lo siguiente:

Renderizar todas las zonas manuales cada vez que el mapa se cargue\
El mapa Leaflet debe consultar el ZoneBuilderStore y dibujar todas las zonas.

Actualizarse en tiempo real ante cambios\
Cuando el usuario renombre una zona, edite un polígono o modifique coordenadas, el render debe actualizarse automáticamente.

Dibujar según tipo de zona\
Point-zone\
Renderiza un marcador con un estilo visual distintivo del City Builder.

Polygon-zone\
Renderiza un polígono cerrado con un color y borde diferenciados del Inspector.

Etiquetado opcional\
Cada zona puede mostrar un pequeño label con el nombre o ID interno (sin sobrecargar visualmente el mapa).

Limpieza interna\
Cuando una zona se elimina en el Panel, el render debe retirarla del mapa sin dejar restos de capas.

**INTEGRACIÓN CON GbpMapView\**
Este paso exige modificar la inicialización del mapa para incluir el nuevo renderer de zonas:

1.  Leer todas las zonas desde ZoneBuilderStore.

2.  Dibujar markers o polígonos según su tipo.

3.  Mantener referencias internas para eliminarlos o actualizarlos.

4.  Re-renderizar cuando el estado del store cambie.

Este render persistente trabaja de forma paralela al Zone Inspector, sin interferir con él.

**COMPORTAMIENTO ESPERADO\**
El mapa debe reflejar continuamente el estado de las zonas en el store.\
Debe soportar:

• varias zonas simultáneas\
• polígonos complejos\
• cambios dinámicos en tiempo real\
• incremento progresivo de zonas sin degradación notable

**RESULTADO FINAL DEL PASO 5\**
El City Builder Manual ya muestra gráficamente todas las zonas definidas por el usuario, completando así la transición del sistema desde la simple estructura de datos hacia una visualización geográfica operativa.

Esta funcionalidad será imprescindible para el último paso de la fase (validación), y en fases posteriores cuando el usuario exporte zonas, analice superposiciones o compare zonas automáticas con zonas manuales.
