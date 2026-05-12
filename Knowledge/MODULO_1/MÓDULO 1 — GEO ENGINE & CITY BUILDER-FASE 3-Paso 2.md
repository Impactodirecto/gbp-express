**GBP EXPRESS – CITY SCANNER Y ZONE ENGINE\**

**MÓDULO 1 — GEO ENGINE & CITY BUILDER\
FASE 3 — Segmentación Geográfica y Construcción de Zonas\
PASO 2 — ZoneBuilder (Asignación de negocios a zonas de la rejilla)**

**Tipo de paso:**\
Paso simple (1 motor principal → 1 archivo)

**Objetivo del PASO 2:**\
Tomar la cuadrícula generada por el GridEngine y:

- Recorrer todos los negocios de la ciudad

- Determinar en qué celda (zona) cae cada negocio según sus coordenadas

- Devolver una estructura de zonas con la lista de negocios asignados a cada una

Este paso convierte la rejilla vacía en **zonas con contenido real**.

**PROCESOS QUE SE IMPLEMENTARÁN**

**1. Cargar grid de zonas**

El ZoneBuilder llamará internamente a:

GridEngine.generarGrid(idCiudad, gridSize)

Con eso obtiene un array de ZonaGrid.

**2. Recoger todos los negocios de la ciudad**

Igual que en BusinessIndexEngine y CityExportEngine:

- Obtener bloques de la ciudad desde BloqueStore

- Obtener negocios de cada bloque con NegocioStore.listByBloque

**3. Determinar en qué zona cae cada negocio**

Para cada negocio:

- Comparar lat y lng con los rangos de cada zona:

- zona.latMin \<= negocio.lat \<= zona.latMax

- zona.lngMin \<= negocio.lng \<= zona.lngMax

- Cuando encaje, se añade a la lista de negocios de esa zona.

**4. Estructura de resultado**

Definiremos una nueva interfaz, por ejemplo:

export interface ZonaDetallada {

idZona: string

latMin: number

latMax: number

lngMin: number

lngMax: number

negocios: string\[\] // o array de objetos negocio

}

Para esta fase, nos basta con:

- idZona

- bounding box

- array de negocios completos (para estadísticas posteriores)

**5. Uso futuro**

El resultado de ZoneBuilder será la base de:

- Cálculo de carga por zona

- Recomendación de nº de agentes

- Pintado de polígonos en el mapa

- Ajustes manuales de zonas en UI

**ARCHIVO DEL PASO**

**Nuevo archivo:**\
backend/geo/zone/ZoneBuilder.ts

Este archivo se limitará a:

- Generar grid

- Asignar negocios

- Devolver el listado de zonas detalladas

(Notarás que mantenemos la lógica pura y reutilizable, sin acoplarla a UI.)

**RESULTADO FINAL DEL PASO 2**

Al terminar:

- Tendremos zonas reales con negocios asignados

- El Zone Engine ya tendrá una primera segmentación utilizable

- Podremos empezar a calcular estadísticas y cargas por zona en pasos siguientes
