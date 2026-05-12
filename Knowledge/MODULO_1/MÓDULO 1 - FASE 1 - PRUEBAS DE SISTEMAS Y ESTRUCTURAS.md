**GBP EXPRESS\
CITY SCANNER & ZONE ENGINE**

**PRUEBAS DE SISTEMA Y ESTRUCTURAS**

**MÓDULO 1 — GEO ENGINE & CITY BUILDER**

**FASE 1 — Modelo Geo y Consistencia de Dominio**

**OBJETIVO DE LA FASE\**
Interpretar URLs de Google Maps, obtener coordenadas, capturar negocios y generar bloques estructurados listos para inventario y distribución posterior.

**ALCANCE\**
Esta fase cubre el flujo completo desde la entrada (URL) hasta la salida (bloques y estado de ciudad), incluyendo backend lógico y UI de control.\
No cubre aún distribución por agentes ni generación de zonas finales.

**ENTRADAS\**
– URL de Google Maps (incluye parámetros de búsqueda y/o coordenadas)\
– Parámetros de captura: ciudad, nombre de bloque, límites operativos (máximo resultados por bloque, etc.)

**SALIDAS\**
– Bloques estructurados de negocios (por ciudad y bloque)\
– Estructura Backend: Ciudad → Bloques → Negocios\
– Estado final de ciudad (totales, densidad, progreso)\
– UI operativa para ver y gestionar bloques

**ESTRUCTURA DE LA FASE\
PASO 1** Backend Geo (Ciudad, Bloque, Negocio)\
**PASO 2** Parser de URL\
**PASO 3** BloqueProcessor (Text Search → Details)\
**PASO 4** CityBlocksView (UI de bloques)\
**PASO 5** Estado final de Ciudad (totales, densidad, progreso)

**METODOLOGÍA DE PRUEBAS DE LA FASE\**
Estas pruebas se realizan en orden. No se avanza a la siguiente si la anterior falla.\
Cada prueba se registra con: Resultado, Evidencia, Incidencias, Decisión (OK / Ajustar / Bloquea avance).

**PRUEBAS PROPUESTAS**

**PASO 1 — Backend Geo (Ciudad, Bloque, Negocio)**

**Prueba 1 Creación de ciudad vacía\**
Objetivo: crear entidad ciudad sin bloques y validar estructura mínima.\
Esperado: ciudad creada, totales en cero, estructura consistente.

**Prueba 2 Creación de bloque asociado a ciudad\**
Objetivo: crear bloque con metadatos mínimos y asociarlo a ciudad.\
Esperado: bloque aparece en ciudad, índices correctos, sin duplicados.

**Prueba 3 Inserción de negocio en bloque\**
Objetivo: añadir un negocio con lat/lng y campos básicos.\
Esperado: negocio se guarda, el bloque incrementa totales, el negocio es recuperable.

**Prueba 4 Validación de consistencia global**\
Objetivo: verificar la coherencia de los totales y relaciones tras la creación de ciudad, bloque y negocio.\
Esperado: totales sincronizados, sin discrepancias entre estructuras y agregados.

**Prueba 5 Deduplificación básica en el mismo bloque\**
Objetivo: insertar dos veces el mismo negocio.\
Esperado: se evita duplicado o se marca como duplicado según lógica del motor.

**PASO 2 — Parser de URL**

**Prueba 1 URL con coordenadas\**
Objetivo: extraer lat/lng correctos desde URL típica con coordenadas.\
Esperado: lat/lng válidos y consistentes.

**Prueba 2 URL sin coordenadas directas\**
Objetivo: detectar ausencia y aplicar fallback (si existe).\
Esperado: el parser devuelve estado controlado (no rompe flujo) y señala “no coords”.

**Prueba 3 Variantes de URL\**
Objetivo: probar 3 variantes reales de URL (corta, larga, con parámetros distintos).\
Esperado: parser robusto, misma salida estructural.

**PASO 3 — BloqueProcessor (Text Search → Details)**

**Prueba 1 Captura mínima por bloque (smoke test)\**
Objetivo: ejecutar un bloque con pocos resultados para validar pipeline completo.\
Esperado: obtiene lista, pide details, genera negocios estructurados.

**Prueba 2 Manejo de errores de red / límites\**
Objetivo: simular error o respuesta incompleta.\
Esperado: reintentos o salida controlada, sin corromper bloque.

**Prueba 3 Consistencia de campos esenciales\**
Objetivo: validar que cada negocio resultante contiene los campos críticos definidos (id, nombre, lat, lng, dirección si existe).\
Esperado: cumplimiento mínimo o marcado explícito de faltantes.

**Prueba 4 Rendimiento por bloque\**
Objetivo: medir tiempo aproximado de captura de un bloque medio.\
Esperado: tiempo dentro de rangos aceptables y sin bloqueos en UI.

**PASO 4 — CityBlocksView (UI de bloques)**

**Prueba 1 Renderizado de bloques\**
Objetivo: ver lista de bloques de una ciudad.\
Esperado: carga estable, sin errores, datos coherentes.

**Prueba 2 Acciones básicas (refrescar / seleccionar / ver** detalle)\
Objetivo: operar la UI como usuario real.\
Esperado: no hay estados colgados ni inconsistencias.

**Prueba 3 Persistencia y recarga\**
Objetivo: recargar la app y verificar que la UI reconstruye estado.\
Esperado: la ciudad y bloques siguen accesibles.

**PASO 5 — Estado final de Ciudad (totales, densidad, progreso)**

**Prueba 1 Totales por ciudad\**
Objetivo: validar totales (bloques, negocios, capturados, duplicados si aplica).\
Esperado: números coherentes con lo capturado.

**Prueba 2 Densidad / progreso\**
Objetivo: validar cálculo de densidad y progreso (si existen en el motor).\
Esperado: valores lógicos, no NaN, no negativos.

**Prueba 3 Integridad de inventario\**
Objetivo: export o inspección interna para confirmar que el inventario final es consistente.\
Esperado: sin negocios “huérfanos” fuera de su bloque/ciudad.

**PLANTILLA DE REGISTRO DE RESULTADOS\**
Para cada prueba, registrar:

– Prueba: (ej. 2.1)\
– Resultado: OK / Ajustar / Bloquea avance\
– Evidencia: (captura, log, salida, etc.)\
– Incidencias: (si aplica)\
– Acción tomada: (si aplica)\
– Decisión: Continuar / Repetir / Corregir y revalidar

**PRUEBA PREVIA — Puesta en marcha de sistema e infraestructura**

**Objetivo**\
Validar que el entorno desktop de GBP Express arranca correctamente y es capaz de montar el frontend React, renderizar vistas y ejecutar lógica posterior sin bloqueos estructurales.

**Acciones realizadas**\
Arranque de la aplicación desktop mediante Tauri y Vite.\
Verificación del entrypoint real del frontend.\
Validación del montaje de React sobre el nodo root del DOM.\
Implementación de vista mínima de arranque para comprobación visual.\
Corrección del sistema de routing para entorno desktop.

**Resultado obtenido**\
La aplicación desktop inicia sin errores.\
React renderiza correctamente contenido visible en pantalla.\
El sistema de routing funciona de forma estable en entorno Tauri.\
La infraestructura base queda operativa y lista para ejecutar lógica de dominio.

**Conclusión**\
La infraestructura y el sistema de arranque de GBP Express quedan **validados**.\
Se alcanza un **estado arrancable mínimo estable**, habilitando la ejecución de pruebas funcionales del Backend Geo a partir de la Prueba 1

**PRUEBA 1 — Creación de ciudad vacía**

**Objetivo**\
Validar la creación de una entidad *Ciudad* sin bloques ni negocios asociados, comprobando la consistencia de su estructura mínima como objeto de dominio.

**Acciones realizadas**\
Implementación de una función de dominio createEmptyCity() para la creación de ciudades vacías.\
Ejecución controlada de la función durante el arranque de la aplicación.\
Inspección del objeto generado mediante trazas de consola.

**Resultado obtenido**\
Se crea correctamente una entidad Ciudad con los siguientes valores iniciales:

- Array de bloques vacío.

- Total de bloques igual a cero.

- Total de negocios igual a cero.

- Identificador único generado automáticamente.

- Marca temporal de creación en formato ISO.

- Slug normalizado generado a partir del nombre de la ciudad.

**Validaciones realizadas**\
La estructura del objeto es consistente y cumple con el modelo definido.\
No se detectan errores ni efectos colaterales durante la creación.\
La operación es independiente de la infraestructura de mapas y de la interfaz gráfica.

**Conclusión**\
La **Prueba 1 — Creación de ciudad vacía** queda **VALIDADA**.\
El Backend Geo dispone de una entidad Ciudad inicializable correctamente, habilitando la ejecución de pruebas posteriores relacionadas con la creación de bloques y negocios.

**PRUEBA 2 — Creación de bloque vacío**

**Objetivo**\
Validar la creación de una entidad *Bloque* vacía asociada a una ciudad existente, comprobando la correcta actualización de relaciones y totales dentro del modelo Geo.

**Acciones realizadas**\
Ejecución de la función de dominio createEmptyBlock() sobre una entidad Ciudad previamente creada.\
Inserción controlada del bloque dentro de la estructura de la ciudad.\
Inspección de los objetos resultantes mediante trazas de consola.

**Resultado obtenido**\
Se crea correctamente una entidad Bloque con los siguientes valores iniciales:

- Array de negocios vacío.

- Total de negocios igual a cero.

- Identificador único generado automáticamente.

- Marca temporal de creación en formato ISO.

- Asociación correcta al identificador de la ciudad.

La entidad Ciudad actualiza su estado de forma consistente:

- Incremento del total de bloques a uno.

- Inclusión del bloque en el array de bloques.

- Total de negocios de la ciudad permanece en cero.

**Validaciones realizadas**\
La relación Ciudad → Bloque es consistente y bidireccional a nivel lógico.\
Los totales agregados reflejan correctamente el nuevo estado.\
No se detectan errores ni efectos colaterales durante la operación.\
La ejecución es independiente de la interfaz gráfica y de la infraestructura de mapas.

**Conclusión**\
La Prueba 2 — Creación de bloque vacío queda **VALIDADA**.\
El Backend Geo soporta correctamente la jerarquía Ciudad–Bloque, quedando habilitado el siguiente nivel de pruebas para la creación de entidades de negocio.

**PRUEBA 3 — Creación de negocio vacío**

**Objetivo**\
Validar la creación de una entidad *Negocio* vacía asociada a un bloque existente, comprobando la correcta actualización de totales y la coherencia jerárquica entre Ciudad, Bloque y Negocio.

**Acciones realizadas**\
Ejecución de la función de dominio createEmptyBusiness() sobre una estructura previamente inicializada de Ciudad y Bloque.\
Inserción controlada del negocio dentro del bloque correspondiente.\
Actualización de totales agregados a nivel de bloque y ciudad.\
Inspección de los objetos resultantes mediante trazas de consola.

**Resultado obtenido**\
Se crea correctamente una entidad Negocio con los siguientes valores iniciales:

- Identificador único generado automáticamente.

- Asociación correcta al identificador del bloque.

- Nombre asignado según el input proporcionado.

- Estado inicial establecido como "empty".

- Marca temporal de creación en formato ISO.

La entidad Bloque refleja correctamente el nuevo estado:

- Inclusión del negocio en el array de negocios.

- Total de negocios actualizado a uno.

La entidad Ciudad actualiza su estado de forma consistente:

- Total de bloques permanece inalterado.

- Total de negocios incrementado a uno.

**Validaciones realizadas**\
La jerarquía Ciudad → Bloque → Negocio es consistente y estable.\
Los totales agregados se actualizan correctamente en cada nivel.\
No se detectan errores ni efectos colaterales durante la operación.\
La ejecución es independiente de la interfaz gráfica y de la infraestructura de mapas.

**Conclusión**\
La **Prueba 3 — Creación de negocio vacío** queda **VALIDADA**.\
El Backend Geo soporta correctamente la creación y vinculación de entidades de negocio, quedando completado el PASO 1 del modelo Geo y habilitando las siguientes fases de pruebas relacionadas con captura, clasificación y procesamiento de negocios.

**PRUEBA 4 — Validación de consistencia global**

**Objetivo**\
Validar la coherencia global de los agregados del modelo Geo tras la creación encadenada de Ciudad, Bloque y Negocio, asegurando la correcta sincronización de totales y relaciones jerárquicas.

**Acciones realizadas**\
Creación controlada de una entidad Ciudad, un Bloque asociado y un Negocio dentro del bloque.\
Ejecución de una función de validación de dominio validateCityConsistency() sobre la entidad Ciudad.\
Inspección del reporte de consistencia generado mediante trazas de consola.

**Resultado obtenido**\
El reporte de consistencia confirma que:

- El total de bloques coincide con el número real de bloques asociados a la ciudad.

- El total de negocios de la ciudad coincide con la suma de los negocios contenidos en sus bloques.

- No existen discrepancias entre los valores agregados y los datos reales del modelo.

**Validaciones realizadas**\
La relación jerárquica Ciudad → Bloque → Negocio es consistente.\
Los agregados globales se mantienen sincronizados tras las operaciones de creación.\
No se detectan errores lógicos ni efectos colaterales durante la validación.\
La prueba es independiente de la interfaz gráfica y de la infraestructura de mapas.

**Conclusión**\
La **Prueba 4 — Validación de consistencia global** queda **VALIDADA**.

### **PRUEBA 5 — Deduplificación básica en el mismo bloque**

**Objetivo**\
Insertar dos veces el mismo negocio dentro de un bloque y validar que el motor evita la duplicación o marca el negocio como duplicado según la lógica definida.

**Acciones realizadas**\
Inserción controlada de un negocio en un bloque mediante una función de dominio con lógica de deduplicación.\
Reintento de inserción del mismo negocio dentro del mismo bloque.\
Inspección del estado final del bloque y de la ciudad mediante trazas de consola.

**Resultado obtenido**\
El primer intento de inserción crea correctamente la entidad de negocio.\
El segundo intento es detectado como duplicado y no genera una nueva entidad.\
El negocio duplicado referencia la entidad original ya existente.\
Los totales de negocios del bloque y de la ciudad permanecen inalterados.

**Validaciones realizadas**\
No se generan duplicados dentro del mismo bloque.\
Los contadores agregados se mantienen coherentes tras intentos repetidos de inserción.\
La lógica de deduplicación no introduce efectos colaterales en el modelo Geo.

**Conclusión**\
La **Prueba 5 — Deduplificación básica en el mismo bloque** queda **VALIDADA**.\
El Backend Geo gestiona correctamente la detección y control de duplicados a nivel de bloque.

Con esta validación se da por **completado el PASO 1 — Backend Geo**, quedando el modelo base preparado para fases posteriores de captura, clasificación y procesamiento de datos reales.

**CIERRE DE PASO 1 — Backend Geo**

**MÓDULO 1 — GEO ENGINE & CITY BUILDER**

**Alcance de la fase**

La FASE 1 ha tenido como objetivo validar el **modelo base de dominio Geo**, asegurando la correcta creación, relación y consistencia de las entidades fundamentales del sistema antes de introducir procesos de captura, análisis o persistencia.

**Pruebas ejecutadas**

Durante esta fase se han ejecutado y validado las siguientes pruebas:

- **Prueba previa — Puesta en marcha de sistema e infraestructura**

- **Prueba 1 — Creación de ciudad vacía**

- **Prueba 2 — Creación de bloque vacío**

- **Prueba 3 — Creación de negocio vacío**

- **Prueba 4 — Validación de consistencia global**

Todas las pruebas han sido ejecutadas de forma controlada, con validación por consola y sin dependencias de interfaz gráfica ni de servicios externos.

**Resultado global**

El modelo Geo cumple con los siguientes criterios:

- Creación consistente de entidades Ciudad, Bloque y Negocio.

- Relaciones jerárquicas claras y estables entre entidades.

- Totales agregados correctamente sincronizados en todos los niveles.

- Ausencia de efectos colaterales o inconsistencias lógicas.

- Independencia total respecto a la infraestructura de mapas y a la UI.

**Estado del sistema**

El **Backend Geo** queda **validado y estabilizado** como núcleo de dominio.\
El sistema se encuentra preparado para evolucionar hacia fases de **captura real de datos**, **procesamiento por URL** y **construcción dinámica de ciudades** sin arrastrar deuda técnica.

**Conclusión**

El Paso 1 de **FASE 1 — Backend Geo** queda **CERRADO Y COMPLETADO**.\
Se habilita el inicio del siguiente Paso de la fase 1 del roadmap con garantías estructurales y coherencia de modelo.

### **PASO 2 — Parser de URL**

### **PRUEBA 1 — URL con coordenadas explícitas**

**Objetivo**\
Extraer coordenadas de latitud y longitud desde una URL típica de Google Maps que incluye coordenadas explícitas.

**Acciones realizadas**\
Ejecución de una función de dominio de parsing sobre una URL real de Google Maps con coordenadas incluidas en su estructura.\
Inspección del objeto resultante mediante trazas de consola.

**Resultado obtenido**\
El parser detecta correctamente la presencia de coordenadas en la URL.\
Se extraen valores numéricos válidos de latitud y longitud.\
La URL original se conserva sin modificaciones.\
El estado de parsing se establece como correcto.

**Validaciones realizadas**\
Las coordenadas extraídas coinciden con los valores presentes en la URL.\
La estructura de salida es consistente y controlada.\
No se producen errores ni efectos colaterales durante el parsing.

**Conclusión**\
La **Prueba 1 — URL con coordenadas explícitas** queda **VALIDADA**.\
El parser de URL es capaz de identificar y extraer correctamente coordenadas desde URLs estándar de Google Maps.

### **PASO 2 — Parser de URL**

### **PRUEBA 2 — URL sin coordenadas directas**

**Objetivo**\
Detectar la ausencia de coordenadas explícitas en una URL de Google Maps y devolver un estado controlado que permita continuar el flujo sin errores.

**Acciones realizadas**\
Ejecución de la función de parsing sobre una URL de Google Maps que no contiene coordenadas explícitas.\
Inspección del objeto resultante mediante trazas de consola.

**Resultado obtenido**\
El parser no detecta coordenadas en la URL proporcionada.\
Los valores de latitud y longitud se establecen como nulos.\
El estado de parsing se marca correctamente como ausencia de coordenadas.\
La estructura de salida se mantiene consistente.

**Validaciones realizadas**\
El sistema no genera errores ante URLs sin coordenadas.\
El estado devuelto permite gestionar flujos alternativos o fallbacks posteriores.\
La URL original se conserva sin modificaciones.

**Conclusión**\
La **Prueba 2 — URL sin coordenadas directas** queda **VALIDADA**.\
El parser gestiona correctamente URLs sin información geográfica explícita sin romper el flujo de ejecución.

### **PASO 2 — Parser de URL**

### **PRUEBA 3 — Variantes reales de URL**

**Objetivo**\
Comprobar que el parser gestiona correctamente distintas variantes reales de URLs de Google Maps y devuelve una salida estructural homogénea y controlada.

**Acciones realizadas**\
Ejecución de la función de parsing sobre tres tipos de URL reales:\
una URL larga con coordenadas explícitas,\
una URL corta sin coordenadas directas,\
y una URL de búsqueda sin información geográfica explícita.\
Inspección de los objetos resultantes mediante trazas de consola.

**Resultado obtenido**\
El parser identifica correctamente la presencia de coordenadas cuando existen.\
Las URLs sin coordenadas explícitas devuelven un estado controlado sin romper el flujo.\
La estructura de salida se mantiene consistente en todos los casos.

**Validaciones realizadas**\
El parser soporta variantes reales de URL sin generar errores.\
El estado devuelto es coherente con el contenido de cada URL.\
La ausencia de coordenadas se gestiona de forma explícita y controlada.

**Conclusión**\
La **Prueba 3 — Variantes reales de URL** queda **VALIDADA**.\
El parser de URL es robusto frente a distintas formas de URL de Google Maps y proporciona una base fiable para los pasos posteriores de captura y procesamiento.

## Estado del PASO 2

- PRUEBA 1 — VALIDADA

- PRUEBA 2 — VALIDADA

- PRUEBA 3 — VALIDADA

**PASO 2 — Parser de URL: CERRADO Y VALIDADO**

**PASO 3 — PRUEBA 1 \| Captura mínima por bloque (smoke test)**

<img src="D:\Mis Documentos\AGENCIA IMPACTO DIRECTO\Impacto Directo\ISLL-GBP EXPRESS\gbp-express\Knowledge\MODULO_1\media/media/image1.png" style="width:5.29473in;height:2.26944in" />

Se ejecuta el pipeline completo de captura por bloque a partir de una URL válida de Google Maps con coordenadas. El sistema procesa correctamente la URL, obtiene los candidatos mediante búsqueda por texto, solicita los detalles de cada candidato y genera entidades de negocio estructuradas.

El proceso finaliza con estado **ok**, sin errores, creando correctamente los negocios asociados al bloque y manteniendo la consistencia del dominio. La ejecución confirma que el BlockProcessor funciona de extremo a extremo en un escenario mínimo controlado.

**Resultado:** PRUEBA VALIDADA Y CERRADA.

**PASO 3 — PRUEBA 2 \| Manejo de errores de red / límites**\
Se ejecuta el BlockProcessor con un adapter que simula un fallo en la obtención de detalles de uno de los candidatos. El proceso finaliza con estado **partial**, captura el error de forma estructurada y mantiene la integridad del dominio, generando únicamente los negocios válidos. La aplicación permanece estable durante toda la ejecución.

<img src="D:\Mis Documentos\AGENCIA IMPACTO DIRECTO\Impacto Directo\ISLL-GBP EXPRESS\gbp-express\Knowledge\MODULO_1\media/media/image2.png" style="width:4.01667in;height:3.83907in" />

**PASO 3 — PRUEBA 3 \| Consistencia de campos esenciales**\
Se ejecuta el BlockProcessor con un adapter que devuelve datos incompletos. El sistema valida los campos críticos mínimos y descarta correctamente los registros que no los cumplen, registrando el error de forma estructurada. El proceso finaliza con estado **partial**, generando únicamente negocios válidos y manteniendo la integridad del dominio.

<img src="D:\Mis Documentos\AGENCIA IMPACTO DIRECTO\Impacto Directo\ISLL-GBP EXPRESS\gbp-express\Knowledge\MODULO_1\media/media/image3.png" style="width:4.54167in;height:3.34006in" />

**PASO 3 — PRUEBA 4 \| Rendimiento por bloque**\
Se ejecuta el BlockProcessor con un volumen medio de candidatos. El tiempo total de procesamiento se mantiene dentro de rangos aceptables (milisegundos), sin bloqueos ni degradación de la aplicación. El pipeline demuestra un rendimiento adecuado para ejecución en background.

<img src="D:\Mis Documentos\AGENCIA IMPACTO DIRECTO\Impacto Directo\ISLL-GBP EXPRESS\gbp-express\Knowledge\MODULO_1\media/media/image4.png" style="width:5.05424in;height:5.68602in" />

**Cierre del PASO 3**

- PRUEBA 1: cerrada

- PRUEBA 2: cerrada

- PRUEBA 3: cerrada

- PRUEBA 4: cerrada

**PASO 3 → CERRADO.**

### PASO 4 — CityBlocksView

### PRUEBA 1 — Renderizado de bloques

### Texto de validación (para el documento)

**PRUEBA 1 — Renderizado de bloques**

**Objetivo**\
Ver la lista de bloques asociados a una ciudad.

**Acciones realizadas**\
Se renderiza la vista CityBlocksView utilizando una ciudad de prueba con varios bloques definidos. La vista se monta como pantalla principal de la aplicación sin lógica adicional de interacción.

**Resultado obtenido**\
La pantalla muestra correctamente el nombre de la ciudad y la lista completa de bloques asociados, incluyendo para cada bloque su nombre y el número de negocios. La UI carga de forma estable y sin errores.

**Validaciones realizadas**

- La vista se renderiza sin errores de ejecución ni warnings en consola.

- Todos los bloques se muestran una sola vez.

- Los datos visualizados son coherentes con el modelo esperado.

- No se detectan estados inconsistentes ni renderizados parciales.

**Conclusión**\
La **PRUEBA 1 — Renderizado de bloques** queda **VALIDADA**.\
La vista CityBlocksView presenta correctamente la información base de una ciudad y sus bloques.

### PRUEBA 2 — Acciones básicas

### Texto de validación (para el documento)

**PRUEBA 2 — Acciones básicas (refrescar / seleccionar / ver detalle)**

**Objetivo**\
Operar la UI de bloques simulando el uso real por parte de un usuario.

**Acciones realizadas**\
Se interactúa con la vista CityBlocksView seleccionando distintos bloques, visualizando su información detallada y utilizando la acción de refresco para reiniciar el estado de la vista.

**Resultado obtenido**\
La selección de bloques funciona correctamente, mostrando el detalle correspondiente al bloque activo. La acción de refresco restablece el estado inicial sin generar inconsistencias. La UI responde de forma fluida y estable ante interacciones repetidas.

**Validaciones realizadas**

- La selección visual del bloque es consistente.

- El detalle mostrado corresponde siempre al bloque seleccionado.

- La acción de refresco no provoca estados colgados ni errores.

- No se producen errores ni warnings en consola.

**Conclusión**\
La **PRUEBA 2 — Acciones básicas** queda **VALIDADA**.\
La UI de bloques permite interacción básica de usuario de forma estable y coherente.

### PRUEBA 3 — Persistencia y recarga

### Texto de validación (para el documento)

**PRUEBA 3 — Persistencia y recarga**

**Objetivo**\
Verificar que la UI reconstruye correctamente el estado de la ciudad y sus bloques tras una recarga de la aplicación.

**Acciones realizadas**\
Se cargó la vista CityBlocksView, se persistió el estado de la ciudad en almacenamiento local y se recargó la aplicación para comprobar la reconstrucción del estado.

**Resultado obtenido**\
Tras la recarga, la ciudad vuelve a mostrarse correctamente junto con la lista completa de bloques. La aplicación no arranca en estado vacío ni presenta inconsistencias visuales. La carga es estable y sin errores.

**Validaciones realizadas**

- La ciudad persiste tras la recarga.

- Los bloques siguen accesibles y correctamente renderizados.

- No se producen errores ni warnings en consola.

- La UI se reconstruye de forma determinista.

**Conclusión**\
La **PRUEBA 3 — Persistencia y recarga** queda **VALIDADA**.

## CIERRE DEL PASO 4

- PRUEBA 1 — Renderizado de bloques: **cerrada**

- PRUEBA 2 — Acciones básicas: **cerrada**

- PRUEBA 3 — Persistencia y recarga: **cerrada**

👉 **PASO 4 — CityBlocksView queda COMPLETADO Y CERRADO.**

### PASO 5 — Estado final de Ciudad

### PRUEBA 1 — Totales por ciudad

### Texto de validación (para el documento)

**PRUEBA 1 — Totales por ciudad**

**Objetivo**\
Validar que los totales agregados de una ciudad (bloques y negocios) son coherentes con los datos capturados.

**Acciones realizadas**\
Se calculan los totales de una ciudad de prueba recorriendo sus bloques y los negocios asociados a cada uno mediante una función de agregado.

**Resultado obtenido**\
La vista muestra correctamente el número total de bloques y el número total de negocios. Los valores calculados coinciden con la estructura de datos definida y no se detectan inconsistencias.

**Conclusión**\
La **PRUEBA 1 — Totales por ciudad** queda **VALIDADA**.

### PRUEBA 2 — Densidad / progreso

### Texto de validación (para el documento)

**PRUEBA 2 — Densidad / progreso**

**Objetivo**\
Validar el cálculo de densidad media y el progreso de captura de una ciudad.

**Acciones realizadas**\
Se calculan los valores de densidad y progreso a partir del número de negocios capturados, el número de bloques existentes y la capacidad definida por bloque.

**Resultado obtenido**\
La densidad media y el progreso se calculan correctamente y se muestran con valores coherentes. No se producen valores NaN, negativos ni inconsistencias en el cálculo. La UI se renderiza de forma estable y sin errores.

**Conclusión**\
La **PRUEBA 2 — Densidad / progreso** queda **VALIDADA**.

**PASO 5 — PRUEBA 3 \| Integridad de inventario**

**Objetivo**\
Confirmar que el inventario final de la ciudad es consistente y no contiene negocios huérfanos fuera de su bloque o ciudad.

**Acciones realizadas**\
Se inspecciona el inventario de una ciudad de prueba recorriendo los bloques y los negocios asociados a cada uno, verificando la integridad de las relaciones.

**Resultado obtenido**\
El inventario se valida como íntegro, no se detectan negocios huérfanos y la estructura de ciudad, bloques y negocios es consistente. La aplicación se mantiene estable durante la inspección.

**Conclusión**\
La **PRUEBA 3 — Integridad de inventario** queda **VALIDADA**.

## CIERRE Y VALIDACIÓN DE FASE 1

**MÓDULO 1 — GEO ENGINE & CITY BUILDER**\
**FASE 1 — Modelo Geo y Consistencia de Dominio**

### Declaración de cierre

Se deja constancia de que la **FASE 1 — Modelo Geo y Consistencia de Dominio** del proyecto **GBP Express — City Scanner & Zone Engine** ha sido ejecutada, verificada y validada conforme a la planificación técnica establecida y a las normas metodológicas definidas para el proyecto.

### Alcance de la fase

Durante la Fase 1 se han desarrollado, probado y validado los siguientes elementos fundamentales del sistema:

- Modelo Geo de dominio puro, independiente de UI y de proveedores externos.

- Entidades jerárquicas **Ciudad → Bloque → Negocio**, con relaciones consistentes.

- Lógica de deduplicación básica a nivel de bloque.

- Parser de URLs de Google Maps con manejo controlado de variantes reales.

- Pipeline de captura por bloque (Text Search → Details) validado mediante pruebas controladas.

- UI básica de bloques para visualización, interacción y persistencia de estado.

- Cálculo de estado final de ciudad: totales, densidad, progreso y verificación de integridad de inventario.

### Pruebas ejecutadas

La fase ha sido validada mediante la ejecución completa y satisfactoria de los siguientes pasos y pruebas:

- **PASO 1 — Backend Geo**

  - Creación de ciudad, bloque y negocio

  - Validación de consistencia global

  - Deduplificación básica en el mismo bloque

- **PASO 2 — Parser de URL**

  - Extracción de coordenadas

  - Manejo de URLs sin coordenadas

  - Control de variantes reales y estados inválidos

- **PASO 3 — BloqueProcessor**

  - Captura mínima por bloque

  - Manejo de errores

  - Consistencia de campos esenciales

  - Rendimiento por bloque

- **PASO 4 — CityBlocksView**

  - Renderizado de bloques

  - Acciones básicas de usuario

  - Persistencia y reconstrucción de estado

- **PASO 5 — Estado final de Ciudad**

  - Totales por ciudad

  - Densidad y progreso

  - Integridad de inventario

Todas las pruebas han producido los resultados esperados, sin errores críticos, sin inconsistencias estructurales y sin efectos colaterales no deseados.

### Conclusión

Se declara que la **FASE 1 queda COMPLETAMENTE VALIDADA Y CERRADA**.\
El sistema dispone de una base Geo sólida, consistente y verificable, preparada para abordar fases posteriores de expansión funcional, integración con servicios externos, escalado y optimización.

Este cierre habilita formalmente el inicio de la **FASE 2** del **MÓDULO 1**, conforme al roadmap del proyecto.
