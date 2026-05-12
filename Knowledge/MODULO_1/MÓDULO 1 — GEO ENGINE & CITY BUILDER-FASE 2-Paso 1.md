**GBP EXPRESS – CITY SCANNER Y ZONE ENGINE\**

**MÓDULO 1 — GEO ENGINE & CITY BUILDER\
FASE 2 — Inventario General de Ciudad\
PASO 1 — BusinessIndexEngine (análisis y resumen de negocios)**

**Objetivo del Paso 1:**\
Construir el motor que analiza todos los negocios de la ciudad y genera un inventario estructurado con estadísticas útiles para exploración, filtros y fases posteriores del Zone Engine.

Este paso es la base del **Inventario**, que servirá para:

- Panel general de la ciudad

- Filtros por flags (huérfanas, sin teléfono, sin web…)

- Resumen por categorías

- Indicadores de calidad de datos

- Exportaciones posteriores

**PROCESOS QUE SE IMPLEMENTARÁN EN ESTE PASO**

**1. Recorrer todos los negocios asociados a la ciudad**

A partir de:

- Todos los bloques de la ciudad

- Negocios por bloque (NegocioStore.listByBloque())

El motor debe agruparlos y procesarlos en memoria.

**2. Contar y clasificar negocios según:**

- Flags:

  - huérfanas

  - sin teléfono

  - sin web

  - sin horario

- Rating (bajo, medio, alto)

- Categoría (más adelante, cuando Places lo permita)

- Totales por bloque

**3. Generar un objeto “CitySummaryBusiness”**

Debe incluir:

- totalNegocios

- totalHuerfanas

- totalSinTelefono

- totalSinWeb

- totalSinHorario

- ratingPromedio

- topProblemas (ranking de flags más comunes)

**4. Guardar estos datos en CiudadStore**

El inventario debe quedar persistido para consultas rápidas posteriores.

**5. Preparar datos para el UI de inventario**

Aunque la UI llegará después, este paso debe dejar preparado:

- Un objeto limpio para mostrar gráficos

- Totales y porcentajes redondeados

- Datos que luego se exportarán a CSV

**ARCHIVO QUE SE CREARÁ EN ESTE PASO**

**Nuevo archivo:**\
backend/geo/BusinessIndexEngine.ts

Este archivo será el motor analítico de inventario.

**RESULTADO FINAL DEL PASO 1**

Al terminar este paso, el sistema será capaz de:

- Analizar todos los negocios de una ciudad

- Crear un inventario real

- Identificar problemas de datos

- Generar estadísticas avanzadas

- Preparar información para exportación y visualización

Este paso pone la base para la pantalla:

**CityInventoryView (Paso 2)**
