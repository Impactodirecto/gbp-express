**GBP EXPRESS – CITY SCANNER Y ZONE ENGINE\**

**MÓDULO 1 — GEO ENGINE & CITY BUILDER\
FASE 3 — Segmentación Geográfica y Construcción de Zonas (Zone Engine)\
PASO 1 — GridEngine (Generación de la cuadrícula de segmentación)**

**Tipo de paso:**\
Paso simple (1 archivo → 1 motor → sin subpasos)

Este paso inicia el **ZONE ENGINE**, el sistema que divide la ciudad en zonas lógicas, aptas para:

- Reparto de agentes

- Recorridos optimizados

- Control territorial

- Asignación de cargas de trabajo

- Mapas y visualización avanzada

**DOCUMENTO PREVIO — PASO 1\
GridEngine (Generación de cuadrícula geográfica)**

**Objetivo:**\
Crear un motor que, a partir de:

- bounding box general de la ciudad

- densidad de bloques

- número aproximado de negocios

genere una cuadrícula:

- uniforme

- escalable

- ajustable

- apta para dividir la ciudad en zonas geográficas ligeramente equilibradas.

Esta cuadrícula será usada en los siguientes pasos:

- PASO 2: ZoneBuilder

- PASO 3: ZoneStatsEngine

- PASO 4: ZoneAssignmentEngine (agentes)

En este PASO 1 solo construimos la **rejilla base**.

**FUNCIONES QUE SE IMPLEMENTARÁN**

**1. Obtener límites globales de la ciudad**

Esto se calcula tomando todos los bloques:

minLat, maxLat

minLng, maxLng

Se crea un bounding box total.

**2. Definir resolución de la cuadrícula**

Primera versión simple:

- 5 × 5 cuadrantes por defecto

- Parámetro ajustable: gridSize

Posteriormente se podrá ajustar dinámicamente según densidad.

**3. Generar celdas con estructura uniforme**

Cada celda tendrá:

- idZona

- latMin, latMax

- lngMin, lngMax

- negociosAsignados = \[\] (se llenará en pasos posteriores)

**4. Guardar el resultado**

Se devolverá un array de zonas (celdas).\
El ZoneBuilder las rellenará después.

**5. Archivo único del PASO 1:**

**GridEngine.ts**\
Lo generamos en:

backend/geo/zone/GridEngine.ts

La carpeta **zone/** será nueva.

**RESULTADO ESPERADO DEL PASO 1**

Al finalizar:

- La ciudad podrá dividirse automáticamente en una rejilla base

- Cada zona queda definida por coordenadas

- Preparamos el terreno para el Zone Builder (PASO 2)
