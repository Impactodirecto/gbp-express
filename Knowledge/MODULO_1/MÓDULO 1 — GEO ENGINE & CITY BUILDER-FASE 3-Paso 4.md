**GBP EXPRESS – CITY SCANNER Y ZONE ENGINE\**

**MÓDULO 1 — GEO ENGINE & CITY BUILDER\
FASE 3 — Segmentación Geográfica y Construcción de Zonas\
PASO 4 — ZoneAssignmentEngine (Asignación de Agentes a Zonas)**

**Tipo de paso:**\
Paso simple (1 motor → 1 archivo)

**Objetivo del PASO 4:**\
Crear el motor que, a partir de:

- El listado de zonas con estadísticas

- Los parámetros de operación (nº de agentes, carga máxima por agente)

asigne automáticamente **qué agente trabaja qué zona**.

Este motor será la base del producto para redes de agentes de Impacto Directo.

**QUÉ HARÁ ESTE MOTOR (versión inicial)**

**1. Recibir estadísticas de zonas**

Se llamará a:

const stats = ZoneStatsEngine.generarStats(idCiudad, gridSize)

Esto nos da todas las zonas con sus cargas.

**2. Recibir nº de agentes disponibles**

Por ahora haremos algo simple:

agentes = \["AGENTE-1", "AGENTE-2", ...\]

Posteriormente se integrará con tu **CRM ClaveBox**.

**3. Cálculo de carga por zona**

Usaremos:

- totalNegocios como métrica principal

- (Más adelante) ponderación por flags y rating

**4. Asignación automática**

Regla inicial:

- Ordenar zonas por carga descendente

- Repartirlas en turnos cíclicos entre agentes

Ejemplo:

Zonas: Z1 Z2 Z3 Z4 Z5 Z6

Agentes: A1 A2

Asignación:

A1: Z1, Z3, Z5

A2: Z2, Z4, Z6

**5. Resultado**

El motor devolverá un array:

\[

{ agente: "AGENTE-1", zonas: \["Z3","Z8"\] },

{ agente: "AGENTE-2", zonas: \["Z1","Z4","Z6"\] },

...

\]

**ARCHIVO DEL PASO**

**Nuevo archivo:**\
backend/geo/zone/ZoneAssignmentEngine.ts

**RESULTADO FINAL DEL PASO 4**

Tendremos el primer sistema funcional de:

- Reparto territorial

- Organización de agentes según carga

- Posibilidad futura de visualizar zonas por colores

- Enviar a cada agente su mapa personalizado
