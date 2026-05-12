**GBP EXPRESS – CITY SCANNER Y CITY BUILDER\**

**MÓDULO 1 — GEO ENGINE & CITY BUILDER\
FASE 5 — City Builder Manual\
PASO 4 — Editor de Polígonos Básico**

**TIPO\**
Integración funcional que permite al usuario definir manualmente la forma y extensión de una zona dibujando un polígono directamente sobre el mapa.

**OBJETIVO DEL PASO 4\**
Permitir transformar una zona nacida como “point-zone” o una zona vacía en una estructura geográfica real mediante un polígono interactivo.\
Este polígono representa la delimitación manual de la zona y servirá tanto para el render persistente del Paso 5 como para validaciones posteriores.

Este paso introduce la primera herramienta geométrica real del City Builder Manual.

**FUNCIONALIDAD DEL EDITOR\**
El editor debe permitir:

Punto 1: Activar el modo de edición de una zona\
El usuario selecciona una zona desde el ZoneBuilderPanel, disparando el modo edición.

Punto 2: Añadir vértices con clic en el mapa\
Cada clic agrega un punto al array polygon del ZoneBuilderStore.

Punto 3: Visualización temporal del polígono\
Mientras se construye, el sistema debe renderizar una línea/polígono ligero (Leaflet Polyline o Polygon).

Punto 4: Finalización del polígono\
Una vez completada la forma, el usuario confirma la acción, quedando registrada en:

• zone.polygon\
• zone.coords = null (si procede)

Punto 5: Edición posterior\
Si se edita un polígono ya existente, se reemplaza el array anterior por el nuevo.

**COMPORTAMIENTO ESPERADO\**
El editor debe funcionar con las siguientes reglas:

Debe ser sencillo y no invasivo\
No es un editor avanzado estilo GIS.\
Debe ser un editor funcional para prototipos y manipulación básica.

El usuario debe tener control sobre cuándo dibuja\
El editor solo se activa cuando el usuario selecciona “Editar polígono” desde una zona concreta.

Debe respetarse la sincronización con el store\
Cada vértice añadido actualiza el estado interno.\
El último click debe cerrar el polígono.

El sistema debe evitar polígonos inválidos\
No se permiten zonas con menos de 3 vértices.\
La validación completa se hará en el Paso 6.

**INTEGRACIONES NECESARIAS\**
ZoneBuilderStore\
Almacena el polígono final.\
Permite actualizar zona específica con updateZone.

ZoneBuilderPanel\
Activa el modo edición para una zona concreta.

GbpMapView\
Renderiza el polígono mientras se dibuja.

Leaflet\
Base técnica para capturar clics y dibujar líneas dinámicas.

**RESULTADO FINAL DEL PASO 4\**
El sistema ya permite que el usuario construya zonas reales mediante polígonos manuales.\
Este paso habilita toda la lógica geoespacial manual de GBP Express y prepara el terreno para:

Paso 5: Render Persistente de Zonas\
Paso 6: Validación y Reglas de coherencia
