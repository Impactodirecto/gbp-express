**GBP EXPRESS – CITY SCANNER Y ZONE ENGINE\**

**MÓDULO 1 — GEO ENGINE & CITY BUILDER\
FASE 1 — Captura por URL\
PASO 1.5 — Estado final de Ciudad (totales, densidad, progreso)**

**Objetivo del Paso 1.5:**\
Una vez que todos los bloques han sido creados y procesados, necesitamos generar el **resumen consolidado de la ciudad**, el cual servirá como referencia para:

- Saber cuántos bloques tiene la ciudad

- Cuántos fueron procesados

- Cuántos negocios totales existen

- La densidad media por bloque

- El estado general del escaneo

- Preparar métricas para el Zone Engine de la Fase 3–4

Este paso **no crea UI todavía**, solo prepara la capacidad del backend para generar y almacenar esta información.

**PROCESOS QUE SE IMPLEMENTARÁN EN ESTE PASO**

**1. Agregado de métricas desde los stores**

El sistema deberá:

- Leer todos los bloques (BloqueStore.listBloques())

- Contar cuántos están en estado "completo"

- Sumar todos los totalNegocios

- Calcular densidad media:

- totalNegocios / totalBloques

**2. Actualizar CiudadStore**

La ciudad debe reflejar estos datos:

- totalBloques

- bloquesProcesados

- totalNegocios

- densidadGlobal

Esto se hará con una única función:

CiudadStore.updateCiudad(idCiudad, { ...resumen })

**3. Crear el archivo CitySummaryEngine (nuevo)**

Archivo encargado de:

- Recopilar toda la información

- Procesarla

- Generar el resumen final

- Guardarla en CiudadStore

- Devolver el objeto resumen

Ruta prevista:

backend/geo/CitySummaryEngine.ts

**4. Preparación para Fases 2, 3 y 4 del Módulo 1**

Los resultados de este paso serán utilizados por:

- El motor de Inventario de Ciudad

- El motor de Recomendación de Agentes

- El Zone Engine (center slicing + clustering)

Sin este paso, el sistema no puede avanzar hacia la segmentación inteligente.

**ARCHIVOS QUE SE CREARÁN EN ESTE PASO**

1.  **Nuevo archivo:**\
    backend/geo/CitySummaryEngine.ts\
    Encargado de generar y guardar el resumen.

2.  **(Opcional más adelante)**\
    Una llamada desde UI para mostrar estos datos.\
    *No se implementa en este paso.*

**RESULTADO FINAL DEL PASO 1.5**

Tras completarlo, el backend será capaz de:

- Resumir el estado general del City Scanner

- Detectar si una ciudad está completa

- Devolver métricas consolidadas

- Alimentar las siguientes fases del Roadmap (inventario y zonas)

Este paso deja el Módulo 1 en un estado maduro para pasar a FASE 2.
