**GBP EXPRESS\
CITY SCANNER & ZONE ENGINE\
PRUEBAS DE SISTEMA Y ESTRUCTURAS**

**MÓDULO 1 — GEO ENGINE & CITY BUILDER\**

**FASE 3 — Configuración de agentes**

**OBJETIVO DE LA FASE**

Determinar el número óptimo de agentes necesarios para cubrir una ciudad y definir criterios objetivos para la distribución equilibrada de la carga de trabajo entre ellos.

**ALCANCE**

Esta fase cubre el análisis del inventario general de ciudad para:

- Calcular el número recomendado de agentes en función del volumen de negocios, bloques y métricas operativas.

- Definir reglas de reparto y equilibrio de carga entre agentes.

- Configurar una representación inicial de agentes y su asignación teórica.

No cubre aún la asignación definitiva de zonas físicas ni la ejecución real del reparto comercial, que se abordará en fases posteriores.

**ENTRADAS**

– Inventario general de ciudad validado (salida de la Fase 2).\
– Métricas agregadas de ciudad y bloques (totales, densidad, progreso).\
– Parámetros de configuración de agentes (capacidad máxima por agente, criterios de equilibrio).

**SALIDAS**

– Recomendación del número de agentes necesarios para la ciudad.\
– Distribución teórica de carga por agente.\
– Configuración inicial de agentes lista para revisión.\
– UI operativa para visualizar y ajustar la configuración de agentes.

**ESTRUCTURA DE LA FASE**

PASO 1 — AgentRecommender\
PASO 2 — AgentConfigView

**METODOLOGÍA DE PRUEBAS DE LA FASE**

Las pruebas de esta fase se ejecutan de forma secuencial.\
No se avanza a un paso posterior si el anterior no ha sido validado.

Cada prueba se documenta registrando:

– Resultado\
– Evidencia\
– Incidencias\
– Acción tomada (si aplica)\
– Decisión (OK / Ajustar / Bloquea avance)

**PRUEBAS PROPUESTAS**

**PASO 1 — AgentRecommender**

**Prueba 1 Recomendación mínima de agentes (smoke test)\**
Objetivo: calcular el número mínimo de agentes necesarios para cubrir la ciudad.\
Esperado: número coherente con el volumen de negocios y parámetros definidos.

**Prueba 2 Equilibrio de carga por agente\**
Objetivo: validar que la carga se distribuye de forma equilibrada entre agentes.\
Esperado: diferencias de carga dentro de márgenes aceptables.

**Prueba 3 Escalabilidad de recomendación\**
Objetivo: simular cambios en el inventario y recalcular agentes necesarios.\
Esperado: el sistema ajusta la recomendación sin inconsistencias.

**PASO 2 — AgentConfigView**

**Prueba 1 Renderizado de configuración de agentes\**
Objetivo: visualizar la configuración propuesta de agentes.\
Esperado: carga estable, sin errores, datos coherentes.

**Prueba 2 Ajustes manuales de configuración\**
Objetivo: permitir modificar número de agentes o parámetros básicos.\
Esperado: la UI responde correctamente y recalcula la distribución.

**Prueba 3 Persistencia y recarga\**
Objetivo: verificar que la configuración de agentes se mantiene tras recarga.\
Esperado: la configuración sigue accesible y consistente.

**PLANTILLA DE REGISTRO DE RESULTADOS**

Para cada prueba, registrar:

– Prueba: (ej. 1.1)\
– Resultado: OK / Ajustar / Bloquea avance\
– Evidencia: (captura, log, salida, etc.)\
– Incidencias: (si aplica)\
– Acción tomada: (si aplica)\
– Decisión: Continuar / Repetir / Corregir y revalidar

### 

### **MÓDULO 1 — GEO ENGINE & CITY BUILDER**

### **FASE 3 — Configuración de Agentes**

### **PASO 1 — AgentRecommender**

### **PRUEBA 1 — Recomendación mínima de agentes (smoke test)**

**Objetivo**\
Calcular el número mínimo recomendado de agentes necesarios para cubrir una ciudad en función del volumen total de negocios y una capacidad objetivo por agente.

**Acciones realizadas**\
Se ejecuta el motor AgentRecommender utilizando como entrada el total de negocios del inventario general de ciudad y un parámetro fijo de capacidad máxima por agente. El cálculo se realiza mediante una división controlada y redondeo superior.

**Resultado obtenido**\
El sistema recomienda correctamente tres agentes para cubrir un total de 73 negocios con una capacidad objetivo de 25 negocios por agente. El resultado es coherente, determinista y no produce valores inválidos.

## Recomendación de agentes

Total negocios: 73

Capacidad por agente: 25

Agentes recomendados: 3

**Validaciones realizadas**

- El número de agentes recomendado es mayor o igual a uno.

- El cálculo es coherente con los parámetros de entrada.

- No se producen valores NaN, negativos ni inconsistentes.

- El proceso se ejecuta sin errores ni advertencias en consola.

**Conclusión**\
La **PRUEBA 1 — Recomendación mínima de agentes** cumple los criterios definidos y queda **APTA PARA CIERRE**, dejando validada la base de cálculo del número de agentes necesarios para una ciudad.

### **MÓDULO 1 — GEO ENGINE & CITY BUILDER**

### **FASE 3 — Configuración de Agentes**

### **PASO 1 — AgentRecommender**

### **PRUEBA 2 — Equilibrio de carga por agente**

**Objetivo**\
Validar que el sistema distribuye la carga de negocios de forma equilibrada entre los agentes recomendados, manteniendo coherencia matemática y estabilidad operativa.

**Acciones realizadas**\
Se ejecuta el motor AgentRecommender con un inventario de ciudad compuesto por 73 negocios y una capacidad objetivo de 25 negocios por agente. Se inspecciona la distribución resultante de carga por agente.

**Resultado obtenido**\
El sistema recomienda tres agentes y distribuye la carga de forma equilibrada: un agente con 25 negocios y dos agentes con 24 negocios cada uno. La diferencia máxima de carga entre agentes es de una unidad.

**Equilibrio de carga por agente**

Total negocios: 73

Agentes recomendados: 3

- Agente 1: 25 negocios

- Agente 2: 24 negocios

- Agente 3: 24 negocios

**Validaciones realizadas**

- La suma total de negocios asignados coincide con el total del inventario.

- No existen agentes con carga negativa o nula injustificada.

- La diferencia máxima de carga entre agentes es ≤ 1.

- El cálculo es determinista y reproducible.

- No se generan errores ni advertencias en consola.

**Conclusión**\
La **PRUEBA 2 — Equilibrio de carga por agente** cumple los criterios definidos y queda **APTA PARA CIERRE**, quedando validada la lógica de reparto equilibrado de carga entre agentes.

### **MÓDULO 1 — GEO ENGINE & CITY BUILDER**

### **FASE 3 — Configuración de Agentes**

### **PASO 1 — AgentRecommender**

### **PRUEBA 3 — Escalabilidad de recomendación**

**Objetivo**\
Validar que el sistema recalcula correctamente la recomendación de agentes al variar el tamaño del inventario de ciudad, manteniendo coherencia, equilibrio de carga y estabilidad del resultado.

**Acciones realizadas**\
Se ejecuta el motor AgentRecommender en tres escenarios representativos: inventario pequeño, medio y grande. Para cada escenario se recalcula el número de agentes y se inspecciona la distribución de carga resultante.

**Resultado obtenido**\
El sistema ajusta correctamente el número de agentes recomendados en función del volumen de negocios. En todos los escenarios la carga se distribuye de forma equilibrada, con diferencias máximas de una unidad entre agentes y sin pérdida de inventario.

## Escalabilidad de recomendación de agentes

### Inventario pequeño

Total negocios: 10

Agentes recomendados: 1

- Agente 1: 10 negocios

### Inventario medio

Total negocios: 73

Agentes recomendados: 3

- Agente 1: 25 negocios

- Agente 2: 24 negocios

- Agente 3: 24 negocios

### Inventario grande

Total negocios: 140

Agentes recomendados: 6

- Agente 1: 24 negocios

- Agente 2: 24 negocios

- Agente 3: 23 negocios

- Agente 4: 23 negocios

- Agente 5: 23 negocios

- Agente 6: 23 negocios

**Validaciones realizadas**

- El número de agentes se incrementa o reduce de forma proporcional al tamaño del inventario.

- La suma de negocios asignados coincide con el total del inventario en todos los escenarios.

- No existen valores negativos, NaN ni inconsistencias.

- La distribución de carga se mantiene equilibrada y determinista.

- El sistema responde correctamente ante cambios de escala.

**Conclusión**\
La **PRUEBA 3 — Escalabilidad de recomendación** cumple los criterios definidos y queda **VALIDADA**, confirmando que el motor AgentRecommender es escalable y estable ante variaciones del inventario.

### **ESTADO DEL PASO**

- PRUEBA 1 — Recomendación mínima: **cerrada**

- PRUEBA 2 — Equilibrio de carga: **cerrada**

- PRUEBA 3 — Escalabilidad: **cerrada**

**PASO 1 — AgentRecommender queda COMPLETAMENTE VALIDADO Y CERRADO.**

### **MÓDULO 1 — GEO ENGINE & CITY BUILDER**

### **FASE 3 — Configuración de Agentes**

### **PASO 2 — AgentConfigView**

### **PRUEBA 1 — Renderizado de configuración de agentes**

**Objetivo**\
Verificar el renderizado correcto de la configuración propuesta de agentes, mostrando número de agentes y carga asignada por cada uno.

**Acciones realizadas**\
Se accede a la vista AgentConfigView y se visualiza la configuración generada automáticamente a partir del inventario de ciudad y la recomendación del motor AgentRecommender.

**Resultado obtenido**\
La vista muestra correctamente el total de negocios, el número de agentes recomendados y una tabla con la carga asignada a cada agente. Los datos son coherentes con el cálculo previo y la UI se renderiza sin errores.

Configuración de Agentes — Ciudad Demo

Total negocios: 73

Agentes recomendados: 3

Agente Negocios asignados

Agente 1 25

Agente 2 24

Agente 3 24

**Validaciones realizadas**

- El número de agentes mostrados coincide con la recomendación del motor.

- La carga por agente es coherente y equilibrada.

- El total de negocios visualizado coincide con el inventario de ciudad.

- El renderizado es estable y sin errores en consola.

**Conclusión**\
La **PRUEBA 1 — Renderizado de configuración de agentes** cumple los criterios definidos y queda **VALIDADA**, quedando confirmada la correcta visualización de la configuración de agentes.

### **MÓDULO 1 — GEO ENGINE & CITY BUILDER**

### **FASE 3 — Configuración de Agentes**

### **PASO 2 — AgentConfigView**

### **PRUEBA 2 — Ajustes manuales de configuración**

**Objetivo**\
Validar que la configuración de agentes puede ajustarse manualmente por el usuario y que el sistema recalcula correctamente el número de agentes y la distribución de carga sin introducir inconsistencias.

**Acciones realizadas**\
Se modifica manualmente el parámetro de capacidad por agente desde la interfaz de configuración, probando distintos valores. Tras cada cambio se observa el recálculo automático del número de agentes recomendados y la redistribución de negocios.

**Resultado obtenido**\
El sistema recalcula correctamente la configuración en todos los escenarios probados. Al reducir la capacidad por agente, aumenta el número de agentes y la carga se reparte de forma equilibrada. Al aumentar la capacidad, disminuye el número de agentes manteniendo coherencia en la asignación. La UI responde de forma inmediata y estable.

**Configuración de Agentes — Ciudad Demo**

**Total negocios:** 73

Capacidad por agente:

20

Agentes recomendados: 4

Agente Negocios asignados

Agente 1 19

Agente 2 18

Agente 3 18

Agente 4 18

**Configuración de Agentes — Ciudad Demo**

**Total negocios:** 73

Capacidad por agente:

37

Agentes recomendados: 2

Agente Negocios asignados

Agente 1 37

Agente 2 36

**Validaciones realizadas**

- El cambio de parámetros provoca un recálculo inmediato y coherente.

- La suma de negocios asignados coincide siempre con el total del inventario.

- No se generan estados intermedios inconsistentes ni errores visuales.

- La distribución de carga se mantiene equilibrada.

- No se producen errores ni advertencias en consola.

**Conclusión**\
La **PRUEBA 2 — Ajustes manuales de configuración** cumple los criterios definidos y queda **VALIDADA**, confirmando que la configuración de agentes es ajustable dinámicamente sin comprometer la estabilidad ni la coherencia del sistema.

### **MÓDULO 1 — GEO ENGINE & CITY BUILDER**

### **FASE 3 — Configuración de Agentes**

### **PASO 2 — AgentConfigView**

### **PRUEBA 3 — Persistencia y recarga**

**Objetivo**\
Verificar que la configuración manual de agentes se persiste correctamente y que, tras una recarga de la aplicación, el sistema reconstruye de forma coherente el estado de la configuración.

**Acciones realizadas**\
Se modifica el parámetro de capacidad por agente desde la interfaz de configuración. Posteriormente se recarga la aplicación para comprobar la restauración del valor persistido y la reconstrucción de la distribución de agentes.

**Resultado obtenido**\
Tras la recarga, la aplicación recupera correctamente el valor de capacidad por agente previamente configurado. El número de agentes recomendados y la distribución de negocios se recalculan de forma coherente con dicho valor, manteniendo la consistencia del inventario y la estabilidad de la UI.

**Configuración de Agentes — Ciudad Demo**

**Total negocios:** 73

Capacidad por agente: 25

Agentes recomendados: 3

Agente Negocios asignados

Agente 1 25

Agente 2 24

Agente 3 24

**Configuración de Agentes — Ciudad Demo**

**Total negocios:** 73

Capacidad por agente: 40

Agentes recomendados: 2

Agente Negocios asignados

Agente 1 37

Agente 2 36

**Validaciones realizadas**

- El valor de capacidad por agente persiste tras la recarga.

- La configuración se reconstruye sin pérdida de datos.

- El número de agentes recomendado es coherente con el valor persistido.

- La distribución de carga se recalcula correctamente.

- No se producen errores ni estados inconsistentes en la interfaz ni en consola.

**Conclusión**\
La **PRUEBA 3 — Persistencia y recarga** cumple los criterios definidos y queda **VALIDADA**, confirmando que la configuración de agentes es persistente y se reconstruye correctamente tras recargar la aplicación.

### **ESTADO DEL PASO**

- PRUEBA 1 — Renderizado de configuración: **cerrada**

- PRUEBA 2 — Ajustes manuales: **cerrada**

- PRUEBA 3 — Persistencia y recarga: **cerrada**

👉 **PASO 2 — AgentConfigView queda COMPLETAMENTE VALIDADO Y CERRADO.**

## CIERRE Y VALIDACIÓN DE FASE

**MÓDULO 1 — GEO ENGINE & CITY BUILDER**\
**FASE 3 — Configuración de Agentes**

### **Declaración de cierre**

Se deja constancia de que la **FASE 3 — Configuración de Agentes** del proyecto **GBP Express — City Scanner & Zone Engine** ha sido ejecutada, verificada y validada conforme a la planificación técnica definida y a las normas metodológicas establecidas para el proyecto.

La fase se ha desarrollado sobre el inventario general de ciudad validado en la Fase 2, sin introducir inconsistencias en el modelo Geo ni dependencias no controladas.

### **Alcance ejecutado**

Durante la Fase 3 se han implementado, probado y validado los siguientes componentes y funcionalidades:

- Cálculo del número recomendado de agentes necesarios para cubrir una ciudad.

- Distribución equilibrada de la carga de negocios entre agentes.

- Escalabilidad del modelo ante variaciones del inventario.

- Configuración visual de agentes mediante interfaz dedicada.

- Ajuste manual de parámetros operativos por parte del usuario.

- Persistencia de la configuración y reconstrucción del estado tras recarga.

- Visualización estable y coherente de la carga asignada a cada agente.

### **Pruebas ejecutadas**

La fase ha sido validada mediante la ejecución completa y satisfactoria de los siguientes pasos y pruebas:

#### **PASO 1 — AgentRecommender**

- Prueba 1 — Recomendación mínima de agentes

- Prueba 2 — Equilibrio de carga por agente

- Prueba 3 — Escalabilidad de recomendación

#### **PASO 2 — AgentConfigView**

- Prueba 1 — Renderizado de configuración de agentes

- Prueba 2 — Ajustes manuales de configuración

- Prueba 3 — Persistencia y recarga

Todas las pruebas han producido los resultados esperados, sin errores críticos, sin inconsistencias estructurales y sin efectos colaterales no deseados.

### **Conclusión**

Se declara que la **FASE 3 queda COMPLETAMENTE VALIDADA Y CERRADA**.

El sistema dispone ahora de un **mecanismo sólido, escalable y configurable para la determinación y gestión de agentes**, preparado para servir como base de la futura asignación de zonas, distribución territorial y ejecución operativa del modelo comercial.

Con el cierre de esta fase, el **MÓDULO 1 — GEO ENGINE & CITY BUILDER** queda funcionalmente completo en lo relativo a captura, inventario y planificación inicial de recursos humanos.
