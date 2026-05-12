**GBP EXPRESS\
CITY SCANNER & ZONE ENGINE\
PRUEBAS DE SISTEMA Y ESTRUCTURAS**

**MÓDULO 1 — GEO ENGINE & CITY BUILDER\**

**FASE 2 — Inventario General de Ciudad**

**OBJETIVO DE LA FASE**

Transformar los datos capturados en un inventario útil para análisis y posterior distribución en zonas.

**ALCANCE**

Esta fase cubre la generación del inventario general de ciudad a partir de la estructura Ciudad → Bloques → Negocios ya validada en la Fase 1, incorporando:

- Indexación y consolidación del inventario de negocios a nivel ciudad.

- Cálculo y exposición de indicadores mínimos útiles para análisis operativo.

- Visualización del inventario a través de una UI dedicada para inspección y control.

No cubre todavía la distribución por agentes ni la generación final de zonas, que se abordará en fases posteriores.

**ENTRADAS**

– Ciudad estructurada con sus bloques y negocios (salida validada de Fase 1).\
– Parámetros operativos de indexación (criterios de ordenación, claves, deduplicación si aplica, límites).\
– Metadatos disponibles de negocio (id, nombre, lat, lng, dirección y otros campos presentes).

**SALIDAS**

– Inventario general de ciudad consolidado e indexado.\
– Indicadores agregados mínimos del inventario (totales, cobertura, estados).\
– UI operativa para inspección, consulta y verificación del inventario.\
– Estructura lista para análisis y posterior distribución en zonas.

**ESTRUCTURA DE LA FASE**

PASO 1 — BusinessIndexEngine\
PASO 2 — CityInventoryView

**METODOLOGÍA DE PRUEBAS DE LA FASE**

Estas pruebas se realizan en orden. No se avanza a la siguiente si la anterior falla.\
Cada prueba se registra co V;M·n: Resultado, Evidencia, Incidencias, Acción tomada (si aplica), Decisión (OK / Ajustar / Bloquea avance).

**PRUEBAS PROPUESTAS**

**PASO 1 — BusinessIndexEngine**

**Prueba 1 Indexación mínima de ciudad (smoke test)\**
Objetivo: generar un índice básico de negocios a nivel ciudad.\
Esperado: se obtiene un inventario consolidado con claves coherentes y sin errores.

**Prueba 2 Normalización mínima de campos esenciales\**
Objetivo: asegurar que los negocios del inventario cumplen mínimos (id, nombre, lat, lng; dirección si existe).\
Esperado: cumplimiento mínimo o marcado explícito de faltantes, sin romper el índice.

**Prueba 3 Deduplificación a nivel ciudad (si aplica)\**
Objetivo: evitar duplicados dentro del inventario general.\
Esperado: no se duplica el mismo negocio en el índice final, o se marca según la lógica definida.

**Prueba 4 Ordenación y estabilidad del índice\**
Objetivo: validar que el índice es determinista (misma entrada, mismo orden/salida).\
Esperado: orden estable, sin resultados aleatorios, sin NaN ni inconsistencias.

**PASO 2 — CityInventoryView**

**Prueba 1 Renderizado del inventario general\**
Objetivo: visualizar el inventario consolidado a nivel ciudad.\
Esperado: carga estable, sin errores, datos coherentes.

**Prueba 2 Acciones básicas de inspección (buscar / filtrar /** seleccionar)\
Objetivo: operar la UI como usuario real para inspeccionar negocios del inventario.\
Esperado: no hay estados colgados, resultados coherentes, selección estable.

**Prueba 3 Persistencia y recarga (si aplica)\**
Objetivo: recargar la app y verificar que el inventario sigue accesible.\
Esperado: la ciudad y el inventario permanecen disponibles y consistentes tras reinicio.

**PLANTILLA DE REGISTRO DE RESULTADOS**

Para cada prueba, registrar:\
– Prueba: (ej. 1.1)\
– Resultado: OK / Ajustar / Bloquea avance\
– Evidencia: (captura, log, salida, etc.)\
– Incidencias: (si aplica)\
– Acción tomada: (si aplica)\
– Decisión: Continuar / Repetir / Corregir y revalidar

### **MÓDULO 1 — GEO ENGINE & CITY BUILDER**

### **FASE 2 — Inventario General de Ciudad**

### **PASO 1 — BusinessIndexEngine**

### **PRUEBA 1 — Indexación mínima de ciudad (smoke test)**

**Objetivo**\
Generar un índice básico de negocios a nivel ciudad a partir de la estructura Ciudad → Bloques → Negocios previamente validada.

**Acciones realizadas**\
Se ejecuta el motor de indexación sobre una ciudad de prueba compuesta por varios bloques y negocios. El motor recorre la jerarquía completa y consolida los negocios en un inventario único a nivel ciudad, generando para cada entrada las referencias mínimas necesarias (ciudad, bloque y negocio).

**Resultado obtenido**\
El sistema genera correctamente un inventario general con tres entradas, una por cada negocio existente en los bloques de la ciudad. Cada elemento del índice contiene identificadores coherentes de negocio, bloque y ciudad, así como los nombres asociados. El total de negocios indexados coincide exactamente con el número de negocios de origen.

**Validaciones realizadas**

- Todos los negocios de los bloques son indexados una sola vez.

- No se generan duplicados ni pérdidas de información.

- Las referencias de bloque y ciudad son coherentes y consistentes.

- El proceso se ejecuta sin errores ni advertencias en consola.

## Inventario General — Ciudad Demo

Total negocios indexados: 3

\[

{

"businessId": "b1",

"blockId": "block-1",

"blockName": "Centro",

"cityId": "city-1",

"cityName": "Ciudad Demo"

},

{

"businessId": "b2",

"blockId": "block-1",

"blockName": "Centro",

"cityId": "city-1",

"cityName": "Ciudad Demo"

},

{

"businessId": "b3",

"blockId": "block-2",

"blockName": "Norte",

"cityId": "city-1",

"cityName": "Ciudad Demo"

}

\]

**Conclusión**\
La **PRUEBA 1 — Indexación mínima de ciudad** cumple los criterios definidos y queda **APTA PARA CIERRE**, quedando el motor preparado para pruebas posteriores de normalización, deduplicación y ordenación del inventario.

### **MÓDULO 1 — GEO ENGINE & CITY BUILDER**

### **FASE 2 — Inventario General de Ciudad**

### **PASO 1 — BusinessIndexEngine**

### **PRUEBA 2 — Normalización mínima de campos esenciales**

**Objetivo**\
Garantizar que los negocios incluidos en el inventario general cumplen los campos mínimos operativos requeridos, sin romper el índice cuando existan datos incompletos.

**Acciones realizadas**\
Se ejecuta el proceso de normalización sobre un conjunto de negocios con distintos niveles de completitud. Para cada negocio se genera una estructura normalizada, asignando valores nulos a los campos ausentes y registrando explícitamente los campos faltantes.

**Resultado obtenido**\
El sistema normaliza correctamente todos los negocios procesados.\
Los negocios con información completa mantienen todos sus valores, mientras que aquellos con campos ausentes presentan valores nulos y una lista explícita de campos faltantes (missingFields). El proceso se ejecuta sin errores ni interrupciones.

## Normalización de negocios

\[

{

"id": "b1",

"name": "Cafetería Centro",

"lat": 40.1,

"lng": -3.7,

"address": "Calle Mayor 1",

"missingFields": \[\]

},

{

"id": "b2",

"name": null,

"lat": 40.2,

"lng": -3.6,

"address": null,

"missingFields": \[

"name"

\]

},

{

"id": "b3",

"name": "Tienda Norte",

"lat": null,

"lng": null,

"address": null,

"missingFields": \[

"lat",

"lng"

\]

}

\]

**Validaciones realizadas**

- Todos los negocios conservan su identificador único.

- Los campos ausentes no generan errores ni valores inválidos.

- Los faltantes quedan correctamente identificados y listados.

- No se producen valores NaN ni inconsistencias estructurales.

- El inventario permanece íntegro y utilizable.

**Conclusión**\
La **PRUEBA 2 — Normalización mínima de campos esenciales** cumple los criterios definidos y queda **APTA PARA CIERRE**, permitiendo avanzar hacia pruebas de deduplicación y estabilidad del índice a nivel ciudad.

### **MÓDULO 1 — GEO ENGINE & CITY BUILDER**

### **FASE 2 — Inventario General de Ciudad**

### **PASO 1 — BusinessIndexEngine**

### **PRUEBA 3 — Deduplificación a nivel ciudad**

**Objetivo**\
Evitar la duplicación de negocios dentro del inventario general de ciudad cuando un mismo negocio aparece en más de un bloque o es indexado múltiples veces.

**Acciones realizadas**\
Se genera un índice inicial de negocios a nivel ciudad a partir de varios bloques, incluyendo un negocio duplicado. Posteriormente se aplica un proceso de deduplicación basado en el identificador único de negocio (businessId).

**Resultado obtenido**\
El índice deduplicado contiene una única entrada por negocio. El negocio duplicado es correctamente detectado y descartado del inventario final. El total de negocios deduplicados coincide con el número real de negocios únicos existentes en la ciudad.

**Validaciones realizadas**

- No existen negocios duplicados en el inventario final.

- El contador de duplicados descartados refleja correctamente el número de repeticiones.

- Las referencias de bloque y ciudad se mantienen coherentes.

- El proceso es determinista y no introduce inconsistencias.

- No se producen errores ni advertencias en consola.

## Deduplificación de inventario

Total original: 4

Total deduplicado: 3

Duplicados descartados: 1

\[

{

"businessId": "b1",

"blockId": "block-1",

"blockName": "Centro",

"cityId": "city-1",

"cityName": "Ciudad Demo"

},

{

"businessId": "b2",

"blockId": "block-1",

"blockName": "Centro",

"cityId": "city-1",

"cityName": "Ciudad Demo"

},

{

"businessId": "b3",

"blockId": "block-2",

"blockName": "Norte",

"cityId": "city-1",

"cityName": "Ciudad Demo"

}

\]

**Conclusión**\
La **PRUEBA 3 — Deduplificación a nivel ciudad** cumple los criterios definidos y queda **APTA PARA CIERRE**, quedando el inventario preparado para pruebas de estabilidad y ordenación del índice.

### **MÓDULO 1 — GEO ENGINE & CITY BUILDER**

### **FASE 2 — Inventario General de Ciudad**

### **PASO 1 — BusinessIndexEngine**

### **PRUEBA 4 — Ordenación y estabilidad del índice**

**Objetivo**\
Verificar que el inventario general de ciudad presenta un orden estable y determinista, garantizando que la misma entrada produce siempre la misma salida ordenada.

**Acciones realizadas**\
Se genera el inventario de negocios a nivel ciudad, se aplica deduplicación y posteriormente un proceso de ordenación explícita basado en criterios jerárquicos (ciudad, bloque y negocio). Se inspecciona el resultado visual y mediante trazas de consola.

**Resultado obtenido**\
El inventario final se presenta ordenado de forma consistente, agrupando correctamente los negocios por bloque y manteniendo un orden estable por identificador. El resultado no varía entre ejecuciones ni recargas.

## Ordenación del inventario

Total negocios: 3

\[

{

"businessId": "b1",

"blockId": "block-1",

"blockName": "Centro",

"cityId": "city-1",

"cityName": "Ciudad Demo"

},

{

"businessId": "b2",

"blockId": "block-1",

"blockName": "Centro",

"cityId": "city-1",

"cityName": "Ciudad Demo"

},

{

"businessId": "b3",

"blockId": "block-2",

"blockName": "Norte",

"cityId": "city-1",

"cityName": "Ciudad Demo"

}

\]

**Validaciones realizadas**

- El número total de negocios coincide con el inventario deduplicado.

- El orden de salida es coherente y reproducible.

- No se generan valores NaN ni inconsistencias de orden.

- El proceso no introduce errores ni advertencias en consola.

**Conclusión**\
La **PRUEBA 4 — Ordenación y estabilidad del índice** cumple los criterios definidos y queda **APTA PARA CIERRE**, quedando validada la estabilidad del inventario general de ciudad.

### **MÓDULO 1 — GEO ENGINE & CITY BUILDER**

### **FASE 2 — Inventario General de Ciudad**

### **PASO 2 — CityInventoryView**

### **PRUEBA 1 — Renderizado del inventario general**

**Objetivo**\
Visualizar el inventario general de ciudad generado a partir del índice consolidado de negocios.

**Acciones realizadas**\
Se renderiza la vista CityInventoryView utilizando el inventario general obtenido tras los procesos de indexación, deduplicación y ordenación. La vista muestra el listado completo de negocios con su bloque y ciudad asociados.

**Resultado obtenido**\
La UI presenta correctamente el inventario general de la ciudad, mostrando el total de negocios y una tabla con todos los elementos indexados. Los datos visualizados son coherentes con el inventario generado y no se producen errores durante el renderizado.

**Inventario General — Ciudad Demo**

Total negocios: 3

**Negocio Bloque Ciudad**

b1 Centro Ciudad Demo

b2 Centro Ciudad Demo

b3 Norte Ciudad Demo

**Validaciones realizadas**

- El número total de negocios coincide con el inventario deduplicado.

- Cada negocio se muestra asociado a su bloque y ciudad correctos.

- La vista carga de forma estable y sin inconsistencias.

- No se detectan errores ni advertencias en consola.

**Conclusión**\
La **PRUEBA 1 — Renderizado del inventario general** queda **VALIDADA**, quedando la vista CityInventoryView preparada para pruebas de interacción y persistencia.

### **MÓDULO 1 — GEO ENGINE & CITY BUILDER**

### **FASE 2 — Inventario General de Ciudad**

### **PASO 2 — CityInventoryView**

### **PRUEBA 2 — Acciones básicas (buscar / filtrar / seleccionar)**

**Objetivo**\
Validar el uso de la UI del inventario general como lo haría un usuario real, comprobando las acciones básicas de búsqueda, filtrado y selección de negocios.

**Acciones realizadas**\
Se interactúa con la vista CityInventoryView utilizando los controles de búsqueda por identificador de negocio, filtro por bloque y selección directa desde la tabla de resultados. Se realizan cambios sucesivos de estado para verificar estabilidad.

**Resultado obtenido**\
La vista responde correctamente a las acciones del usuario. La búsqueda y el filtrado funcionan de forma coherente, mostrando únicamente los negocios que cumplen los criterios activos. La tabla se actualiza sin inconsistencias y la UI permanece estable durante toda la interacción.

**Inventario General — Ciudad Demo**

Buscar por ID de negocio

Todos los bloques

Total visibles: 3

**Negocio Bloque Ciudad**

b1 Centro Ciudad Demo

b2 Centro Ciudad Demo

b3 Norte Ciudad Demo

**Inventario General — Ciudad Demo**

Buscar por ID de negocio

Centro

Total visibles: 2

**Negocio Bloque Ciudad**

b1 Centro Ciudad Demo

b2 Centro Ciudad Demo

**Inventario General — Ciudad Demo**

Buscar por ID de negocio

Norte

Total visibles: 1

**Negocio Bloque Ciudad**

b3 Norte Ciudad Demo

**Validaciones realizadas**

- La búsqueda por ID de negocio filtra correctamente los resultados.

- El filtro por bloque limita el inventario mostrado de forma coherente.

- La selección de negocios no genera estados colgados ni errores.

- La vista mantiene estabilidad ante cambios repetidos de filtros.

- No se producen errores ni advertencias en consola.

**Conclusión**\
La **PRUEBA 2 — Acciones básicas (buscar / filtrar / seleccionar)** cumple los criterios definidos y queda **APTA PARA CIERRE**, quedando validada la interacción básica de usuario sobre el inventario general de ciudad.

### **MÓDULO 1 — GEO ENGINE & CITY BUILDER**

### **FASE 2 — Inventario General de Ciudad**

### **PASO 2 — CityInventoryView**

### **PRUEBA 3 — Persistencia y recarga**

**Objetivo**\
Verificar que, tras una recarga de la aplicación, el inventario general de ciudad reconstruye correctamente su estado y mantiene accesible la información previamente visualizada.

**Acciones realizadas**\
Se interactúa con la vista CityInventoryView aplicando filtros por bloque y seleccionando negocios concretos. Posteriormente se recarga la aplicación para comprobar la persistencia y reconstrucción del estado.

**Resultado obtenido**\
Tras la recarga, el inventario general vuelve a mostrarse correctamente. Los filtros aplicados y la selección activa se restauran de forma coherente, manteniendo el número de resultados visibles y el detalle del negocio seleccionado. La UI no presenta estados vacíos ni inconsistencias.

**Inventario General — Ciudad Demo**

Buscar por ID de negocio

Todos los bloques

Total visibles: 3

**Negocio Bloque Ciudad**

b1 Centro Ciudad Demo

b2 Centro Ciudad Demo

b3 Norte Ciudad Demo

**Inventario General — Ciudad Demo**

Buscar por ID de negocio

Centro

Total visibles: 2

**Negocio Bloque Ciudad**

b1 Centro Ciudad Demo

b2 Centro Ciudad Demo

**Inventario General — Ciudad Demo**

Buscar por ID de negocio

Norte

Total visibles: 1

**Negocio Bloque Ciudad**

b3 Norte Ciudad Demo

**Detalle**

ID: b3

Bloque: Norte

Ciudad: Ciudad Demo

**Validaciones realizadas**

- El inventario general permanece accesible tras la recarga.

- Los filtros por bloque se restauran correctamente.

- La selección de negocio persiste y muestra su detalle.

- No se producen errores ni advertencias en consola.

- La reconstrucción del estado es determinista.

**Conclusión**\
La **PRUEBA 3 — Persistencia y recarga** cumple los criterios definidos y queda **VALIDADA**, quedando verificada la persistencia del inventario general de ciudad.

## CIERRE DEL PASO 2 — CityInventoryView

- PRUEBA 1 — Renderizado del inventario general: **cerrada**

- PRUEBA 2 — Acciones básicas: **cerrada**

- PRUEBA 3 — Persistencia y recarga: **cerrada**

👉 **PASO 2 — CityInventoryView queda COMPLETADO Y CERRADO.**

## CIERRE Y VALIDACIÓN DE FASE 

**MÓDULO 1 — GEO ENGINE & CITY BUILDER**\
**FASE 2 — Inventario General de Ciudad**

### **Declaración de cierre**

Se deja constancia de que la **FASE 2 — Inventario General de Ciudad** del proyecto **GBP Express — City Scanner & Zone Engine** ha sido ejecutada, verificada y validada conforme a la planificación técnica establecida y a las normas metodológicas definidas para el proyecto.

La fase se ha desarrollado sobre la base sólida y validada de la Fase 1, sin introducir dependencias no controladas ni romper la consistencia del modelo Geo existente.

### **Alcance ejecutado**

Durante la Fase 2 se han implementado, probado y validado los siguientes componentes y funcionalidades:

- Generación de un **inventario general de negocios a nivel ciudad**, a partir de la estructura Ciudad → Bloques → Negocios.

- Indexación consolidada de negocios mediante el **BusinessIndexEngine**.

- Normalización mínima de campos esenciales sin ruptura del inventario.

- Deduplificación de negocios a nivel ciudad.

- Ordenación determinista y estable del inventario.

- Visualización del inventario general mediante **CityInventoryView**.

- Interacción básica de usuario (búsqueda, filtrado, selección).

- Persistencia y reconstrucción del estado del inventario tras recarga de la aplicación.

### **Pruebas ejecutadas**

La fase ha sido validada mediante la ejecución completa y satisfactoria de los siguientes pasos y pruebas:

#### **PASO 1 — BusinessIndexEngine**

- Prueba 1 — Indexación mínima de ciudad

- Prueba 2 — Normalización mínima de campos esenciales

- Prueba 3 — Deduplificación a nivel ciudad

- Prueba 4 — Ordenación y estabilidad del índice

#### **PASO 2 — CityInventoryView**

- Prueba 1 — Renderizado del inventario general

- Prueba 2 — Acciones básicas (buscar / filtrar / seleccionar)

- Prueba 3 — Persistencia y recarga

Todas las pruebas han producido los resultados esperados, sin errores críticos, sin inconsistencias estructurales y sin efectos colaterales no deseados.

### **Conclusión**

Se declara que la **FASE 2 queda COMPLETAMENTE VALIDADA Y CERRADA**.

El sistema dispone ahora de un **inventario general de ciudad sólido, consistente, determinista y operativo**, apto para análisis, inspección y uso como base para procesos posteriores de segmentación, zonificación y distribución.

Con este cierre, el **MÓDULO 1** queda preparado para abordar fases posteriores de mayor nivel operativo sin necesidad de revisiones estructurales sobre el inventario base.
