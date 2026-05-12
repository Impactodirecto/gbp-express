**GBP EXPRESS – CITY SCANNER Y ZONE ENGINE\
\
MÓDULO 1 — GEO ENGINE & CITY BUILDER\
FASE 1 — Captura por URL\
PASO 1.2 — Parser de URL Google Maps**

**Objetivo del paso:**\
Crear el componente que interpreta la URL de Google Maps pegada por el usuario o agente y extrae los parámetros esenciales para generar un bloque de análisis.

Es el “traductor” entre la URL de Google y nuestro motor GEO.\
Sin él, no se pueden crear bloques automáticos.

**PROCESOS QUE SE CREARÁN EN ESTE PASO**

**1. Extracción de coordenadas (latitud, longitud)**

El parser identificará dentro de la URL el patrón estándar:

@LAT,LNG,ZOOMz

Ejemplo:

https://www.google.com/maps/@4.65152,-74.06282,15z

De aquí obtenemos:

- lat = 4.65152

- lng = -74.06282

- zoom = 15

**2. Cálculo de boundingBox aproximado**

Según el zoom obtenido, generamos un bounding box aproximado:

north, south, east, west

Este bounding box será usado por el **BloqueProcessor** para delimitar dónde buscar negocios.

**3. Validación mínima de URL**

Comprobación de que la URL contiene patrón válido; si no, devolver error simple.

**4. Normalización de salida**

El parser devolverá un objeto limpio:

{

lat: number,

lng: number,

zoom: number,

boundingBox: {...}

}

Este objeto será usado directamente al crear un bloque en la BloqueStore.

**ARCHIVOS QUE SE CREARÁN EN ESTE PASO**

**Archivo principal del paso:**

1.  UrlParser.ts\
    Ubicación: backend/geo/UrlParser.ts\
    Tipo: nuevo archivo

Este archivo será llamado desde cualquier lugar de la app donde se reciba una URL.

**RESULTADO FINAL DEL PASO 1.2**

Al finalizar este paso:

- La app podrá interpretar cualquier URL de Google Maps.

- Podrá extraer coordenadas y zoom automáticamente.

- Podrá generar bounding boxes válidos para el procesamiento.

- Tendremos un módulo limpio, reutilizable, estable y centralizado para todo el motor GEO.
