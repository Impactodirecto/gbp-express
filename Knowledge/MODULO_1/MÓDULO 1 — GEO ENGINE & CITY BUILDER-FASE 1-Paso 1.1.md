**GBP EXPRESS – CITY SCANNER Y ZONE ENGINE\**

**FASE 1 — Captura por URL y Procesamiento de Bloques\**

**Objetivo: recibir URL de Google Maps → extraer coordenadas → generar bloque → consultar → almacenar negocios**

**1.1 Backend Geo (Ciudad, Bloque, Negocio)**

**Estructura de carpetas**

/backend

/geo

CiudadStore.ts

BloqueStore.ts

NegocioStore.ts

types.ts

**Modelos mínimos requeridos**

**types.ts**

- Ciudad

  - idCiudad

  - nombre

  - totalBloques

  - bloquesProcesados

  - totalNegocios

  - densidadGlobal

  - fechaCreacion

- Bloque

  - idBloque

  - idCiudad

  - urlOriginal

  - lat

  - lng

  - zoom

  - boundingBox

  - estado: pendiente \| procesando \| completo

  - totalNegocios

- Negocio

  - idNegocio

  - idBloque

  - placeId

  - nombre

  - lat

  - lng

  - direccion

  - telefono

  - web

  - rating

  - totalReviews

  - flags: { huérfana, sinTelefono, sinWeb, etc. }

**¿Qué debe hacer esta parte?**

1.  Preparar los modelos.

2.  Cargar/guardar datos en JSON o SQLite (provisional).

3.  Exponer funciones como:

    - createCiudad()

    - addBloque()

    - updateBloqueEstado()

    - addNegocio()

    - listBloquesPendientes()

Con esto dejamos preparado el contenedor donde va a caer toda la información procesada.

**====================================================\
1.2 Parser de URL Google Maps**

Archivo: **geo/UrlParser.ts**

**Entrada**

URL tal cual la pega el usuario, ejemplos:

- https://www.google.com/maps/@4.65152,-74.06282,15z

- URL complejas con parámetros adicionales

**Salida**

Objeto:

{

lat,

lng,

zoom,

boundingBox

}

**Lógica mínima**

1.  Detectar patrón @lat,lng,zoom.

2.  Convertir strings a número.

3.  Calcular **boundingBox aproximado** según zoom:

    - zoom bajo = box más grande

    - zoom alto = box pequeño

4.  Retornar objeto listo para guardar en BloqueStore.

**====================================================\
1.3 BloqueProcessor (Text Search → Details)**

Archivo: **geo/BloqueProcessor.ts**

Este es el núcleo del Módulo 1.

**Qué debe hacer:**

1.  Recibir un Bloque pendiente.

2.  Ejecutar **Places Text Search / Nearby Search** sobre sus coordenadas.

3.  Recoger lista de business candidates.

4.  Para cada uno:

    - Obtener PlaceID

    - Hacer llamada a **Place Details**

    - Extraer datos limpios

    - Crear objeto Negocio

5.  Guardar en NegocioStore.

6.  Actualizar estado del bloque → “completo”.

**Importante**

Aquí dejamos preparado el campo flags, que será crucial en Portal Agentes.

**====================================================\
1.4 Interface CityBlocksView (UI gestión de bloques)**

Pantalla operativa en escritorio:

**Funciones:**

- Añadir URL

- Crear automáticamente un Bloque asociado a esa ciudad

- Ver listado de bloques

- Estado: pendiente / procesando / completo

- Botón “Procesar”

- Botón “Procesar todos”

- Indicador de progreso por bloque y global

**Minimos UI:**

- Lista vertical de bloques

- Botones de acción

- Panel resumen:

  - totalBloques

  - procesados

  - % completado

**====================================================\
1.5 Estado final de Ciudad**

Al terminar todos los bloques:

**Cálculos:**

- totalNegocios

- densidad promedio por bloque

- % bloques con flags críticos

- ratios por categoría (si ya las clasificamos)

**Guardado:**

CiudadStore.updateCiudad(id, { ...resumen })

Esto cierra la Fase 1.
