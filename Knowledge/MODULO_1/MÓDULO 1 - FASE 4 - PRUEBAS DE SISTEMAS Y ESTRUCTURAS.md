**GBP EXPRESS\
CITY SCANNER & ZONE ENGINE**

**PRUEBAS DE SISTEMA Y ESTRUCTURAS**

**MÓDULO 1 — GEO ENGINE & CITY BUILDER**

**FASE 4 — Explorador Avanzado (Inspector Manual)**

**OBJETIVO DE LA FASE**

Dotar al sistema de un motor interactivo de inspección manual que permita analizar puntos concretos del mapa, detectar oportunidades preliminares y preparar información estructurada para la futura construcción manual de zonas.

Esta fase introduce un modo de exploración activa sobre el mapa, controlado por el usuario, sin alterar el inventario general ni la lógica automática ya validada.

**ALCANCE**

Esta fase cubre:

– Activación y desactivación de un modo Inspector sobre el mapa.\
– Captura manual de coordenadas mediante interacción directa (clic).\
– Gestión de estado global del Inspector.\
– Visualización contextual de datos asociados al punto inspeccionado.\
– Detección preliminar de oportunidades basada en datos disponibles.\
– Representación visual dinámica mediante un marcador único móvil.

No cubre aún:

– Creación o persistencia de zonas.\
– Asignación real de negocios a zonas.\
– Exclusividades territoriales.\
– Automatización de oportunidades.

Estos elementos se abordarán en fases posteriores del proyecto.

**ENTRADAS**

– Mapa Leaflet operativo (salida validada de fases anteriores).\
– Modelo Geo y coordenadas normalizadas.\
– Inventario general de ciudad disponible en memoria.\
– UI base de control ya validada.

**SALIDAS**

– Panel Inspector operativo y controlable por el usuario.\
– Estado global del Inspector correctamente gestionado.\
– Coordenadas capturadas y propagadas al sistema.\
– Marcador visual único y dinámico sincronizado con la inspección.\
– Vista de oportunidades preliminares asociadas al punto inspeccionado.

**ESTRUCTURA DE LA FASE**

PASO 1 — Panel del Zone Inspector\
PASO 2 — ZoneInspectorStore\
PASO 3 — OpportunityEngine & OpportunityView\
PASO 4 — Captura de Coordenadas\
PASO 5 — Marcador Visual Dinámico

**METODOLOGÍA DE PRUEBAS DE LA FASE**

Las pruebas de esta fase se ejecutan de forma secuencial.\
No se avanza a un paso posterior si el anterior no ha sido validado explícitamente.

Cada prueba deberá documentarse registrando:

– Resultado\
– Evidencia\
– Incidencias\
– Acción tomada (si aplica)\
– Decisión (OK / Ajustar / Bloquea avance)

**PRUEBAS PROPUESTAS**

## PASO 0 — Preparación del Modo Inspector

Antes de ejecutar los pasos funcionales de esta fase, se introduce un paso previo de carácter estructural cuyo objetivo es habilitar la existencia del Modo Inspector en el sistema.

Este paso crea el anclaje mínimo necesario para permitir la activación y desactivación del Inspector desde la UI, sin introducir todavía lógica de inspección ni afectar al comportamiento del mapa o del explorador.

La validación de este paso es condición necesaria para la ejecución de las pruebas definidas en el PASO 1.

**Prueba 1 — Activación y desactivación del Modo Inspector**

El sistema debe permitir al usuario activar y desactivar el Modo Inspector mediante un control visible en la interfaz, mostrando de forma clara el estado actual del modo.

**PASO 1 — Panel del Zone Inspector**

**Prueba 1 — Activación y desactivación del Inspector**\
Objetivo: validar que el usuario puede activar y desactivar el modo Inspector desde la UI.\
Esperado: el sistema entra y sale del modo Inspector sin efectos colaterales.

**PASO 2 — ZoneInspectorStore**

**PRUEBA 1 — Gestión de coordenadas**

**Objetivo**\
Comprobar que las coordenadas lat y lng se almacenan y actualizan correctamente en el ZoneInspectorStore tras la interacción del usuario.

**Acciones realizadas**\
Con el Modo Inspector activo, se interactúa con el mapa capturando coordenadas y se observa su propagación al store.

**Resultado esperado**\
Las coordenadas almacenadas son coherentes, consistentes y no presentan estados nulos inesperados.

**PRUEBA 2 — Reset de estado**

**Objetivo**\
Validar que el reset del ZoneInspectorStore limpia correctamente todos los estados asociados al Inspector.

**Acciones realizadas**\
Se ejecuta la acción de reset del Inspector y se verifica la limpieza de los estados enabled, coords y cualquier dato temporal asociado.

**Resultado esperado**\
El estado del Inspector queda limpio y consistente tras el reset.

**PRUEBA 3 — Renderizado del panel sincronizado con el store**

**Objetivo**\
Verificar que el panel del Zone Inspector renderiza información coherente basada en el estado real del ZoneInspectorStore.

**Acciones realizadas**\
Con el store operativo, se activa el Inspector, se capturan coordenadas y se observa el renderizado de los datos asociados en el panel.

**Resultado esperado**\
El panel refleja correctamente el estado enabled y las coordenadas almacenadas en el store, con renderizado estable y sin errores.

**PASO 3 — OpportunityEngine & OpportunityView**

**PRUEBA 1 — Detección preliminar de oportunidades**

**Objetivo**\
Evaluar la detección básica de oportunidades en un punto inspeccionado utilizando los datos disponibles del inventario de ciudad.

**Acciones realizadas**\
Con coordenadas válidas en el Inspector, se ejecuta el motor de oportunidades y se analizan los resultados obtenidos.

**Resultado esperado**\
Las oportunidades detectadas son coherentes con los datos existentes y los criterios definidos.

**PRUEBA 2 — Visualización de oportunidades**

**Objetivo**\
Validar la correcta representación visual de las oportunidades detectadas en la interfaz.

**Acciones realizadas**\
Se inspecciona un punto con oportunidades detectadas y se observa su visualización en la UI.

**Resultado esperado**\
La vista de oportunidades es clara, estable y sincronizada con el punto inspeccionado.

**PASO 4 — Captura de Coordenadas**

**PRUEBA 1 — Captura por clic en mapa**

**Objetivo**\
Validar la captura correcta de coordenadas lat/lng al hacer clic en el mapa con el Modo Inspector activo.

**Acciones realizadas**\
Se realizan clics en distintos puntos del mapa con el Inspector activado.

**Resultado esperado**\
Las coordenadas capturadas son correctas y se actualizan en el store.

**PRUEBA 2 — Sincronización con estado global**

**Objetivo**\
Asegurar que la captura de coordenadas impacta correctamente en el estado global del Inspector.

**Acciones realizadas**\
Se capturan coordenadas y se verifica la coherencia entre el mapa, el store y el panel del Inspector.

**Resultado esperado**\
Existe coherencia total entre mapa, store y panel.

**PASO 5 — Marcador Visual Dinámico**

**PRUEBA 1 — Renderizado del marcador único**

**Objetivo**\
Verificar que existe un único marcador visual activo durante la inspección.

**Acciones realizadas**\
Se realizan múltiples clics en el mapa con el Inspector activo.

**Resultado esperado**\
No se duplican marcadores; solo existe uno activo.

**PRUEBA 2 — Movimiento dinámico del marcador**

**Objetivo**\
Validar que el marcador se desplaza siguiendo los clics del Inspector.

**Acciones realizadas**\
Se inspeccionan distintos puntos del mapa de forma consecutiva.

**Resultado esperado**\
El marcador se mueve de forma fluida y sincronizada con cada clic.

**PRUEBA 3 — Comportamiento al desactivar Inspector**

**Objetivo**\
Comprobar el comportamiento visual del marcador al salir del Modo Inspector.

**Acciones realizadas**\
Se desactiva el Inspector con un marcador activo.

**Resultado esperado**\
El marcador se oculta o neutraliza correctamente.

**PLANTILLA DE REGISTRO DE RESULTADOS**

Para cada prueba, registrar:

– Prueba: (ej. 1.1)\
– Resultado: OK / Ajustar / Bloquea avance\
– Evidencia: (captura, log, salida, etc.)\
– Incidencias: (si aplica)\
– Acción tomada: (si aplica)\
– Decisión: Continuar / Repetir / Corregir y revalidar

**MÓDULO 1 — GEO ENGINE & CITY BUILDER\
FASE 4 — Explorador Avanzado (Inspector Manual)\**

PASO 0 — Preparación del Modo Inspector

**Objetivo\**
Preparar la base técnica necesaria para habilitar la existencia del Modo Inspector en el sistema, permitiendo su activación y desactivación desde la interfaz en fases posteriores, sin introducir todavía lógica funcional ni elementos sujetos a validación.

**Acciones realizadas\**
Se ha implementado un anclaje estructural en la pantalla principal del mapa que introduce un estado interno de Modo Inspector. Este estado es controlable desde la interfaz mediante un control visible, pero no está aún vinculado a ningún componente funcional ni a lógica de inspección.

La implementación se ha realizado de forma local, sin modificar el comportamiento del mapa Leaflet ni del explorador existente, y sin introducir dependencias con stores, motores de oportunidad ni captura de coordenadas.

**Resultado obtenido\**
El sistema dispone de la infraestructura mínima necesaria para soportar un Modo Inspector como estado diferenciable, quedando preparado para la ejecución de las pruebas funcionales definidas a partir del PASO 1.

**Validaciones realizadas\**
• Se ha introducido un estado específico para el Modo Inspector.\
• La implementación no afecta al comportamiento del mapa ni del explorador.\
• No se han introducido efectos colaterales ni errores en la aplicación.\
• La base técnica es coherente con los pasos funcionales definidos para esta fase.

**Conclusión\**
El PASO 0 — Preparación del Modo Inspector se considera **COMPLETADO** como paso de ejecución técnica.\
No se asocian pruebas funcionales a este paso.\
Se habilita el avance al **PASO 1 — Panel del Zone Inspector**, donde se realizará la primera validación observable del Modo Inspector.

**MÓDULO 1 — GEO ENGINE & CITY BUILDER\
FASE 4 — Explorador Avanzado (Inspector Manual)\**

**PASO 1 — Panel del Zone Inspector\
PRUEBA 1 — Activación y desactivación del Inspector**

**Objetivo**\
Validar que el usuario puede activar y desactivar el Modo Inspector desde la interfaz de usuario, y que el sistema responde mostrando u ocultando el panel del Zone Inspector sin producir efectos colaterales.

**Acciones realizadas**\
Se ha interactuado con el control “Inspector ON / OFF” situado en la barra superior de la vista del mapa dentro del Explorador de Negocios, alternando el estado del Modo Inspector en varias ocasiones.

**Resultado obtenido**\
Al activar el Modo Inspector, el panel del Zone Inspector se renderiza correctamente en la interfaz.\
Al desactivar el Modo Inspector, el panel desaparece de forma inmediata.\
Durante la activación y desactivación, el mapa y el explorador continúan funcionando con normalidad.

<img src="D:\Mis Documentos\AGENCIA IMPACTO DIRECTO\Impacto Directo\ISLL-GBP EXPRESS\gbp-express\Knowledge\MODULO_1\media/media/image1.png" style="width:5.90556in;height:2.66042in" />

<img src="D:\Mis Documentos\AGENCIA IMPACTO DIRECTO\Impacto Directo\ISLL-GBP EXPRESS\gbp-express\Knowledge\MODULO_1\media/media/image2.png" style="width:5.90556in;height:2.65208in" />

**Validaciones realizadas**\
• El control ON / OFF es visible y accesible desde la UI.\
• El panel del Zone Inspector aparece únicamente cuando el Inspector está activo.\
• El panel desaparece al desactivar el Inspector.\
• No se producen errores en consola.\
• No se detectan efectos colaterales sobre el mapa ni sobre el explorador.

**Conclusión**\
La **PRUEBA 1 — Activación y desactivación del Inspector** cumple los criterios definidos y queda **VALIDADA**, confirmando que el Modo Inspector puede activarse y desactivarse correctamente desde la interfaz.\
Se autoriza el avance al siguiente paso de la fase.
