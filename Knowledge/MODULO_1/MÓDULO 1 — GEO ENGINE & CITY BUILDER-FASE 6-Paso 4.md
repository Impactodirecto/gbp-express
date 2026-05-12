**GBP EXPRESS – CITY SCANNER Y CITY BUILDER**

**\
MÓDULO 1 — GEO ENGINE & CITY BUILDER\
FASE 6 — City Builder Automático (Zone Engine)\
PASO 4 — ZoneAssembler**

**TIPO**\
Motor integrador que toma los resultados de los tres pasos anteriores:

• El núcleo comercial y sus celdas densas\
• Los sectores radiales del centro\
• Los clusters de negocios periféricos

y los combina para generar las **zonas automáticas finales**.

El ZoneAssembler es el corazón del City Builder Automático.

**OBJETIVO DEL PASO 4\**
Construir zonas completas, equilibradas y coherentes que combinen:

**Centro denso segmentado\**
Sectores radiales generados en el Paso 2

**Periferia agrupada\**
Clusters periféricos del Paso 3

**Asignación racional\**
Cada sector absorbe los clusters que le corresponden según:

• orientación angular\
• proximidad\
• densidad\
• continuidad espacial

El resultado final será una estructura de zonas automáticas preparadas para visualizarse y usarse directamente por los agentes.

**FUNCIONALIDAD PRINCIPAL\**
El ZoneAssembler debe realizar los siguientes procesos:

1.  Crear la estructura inicial de zonas\
    Para cada sector hacer:

zona.id\
zona.centroid\
zona.centerSector: sector base\
zona.peripheryClusters: array vacío (de momento)\
zona.businesses: lista combinada

2.  Asignar cada cluster periférico a su sector correspondiente\
    Usar sectorCandidate (calculado en el Paso 3).\
    Añadir el cluster al sector.

3.  Unificar datos de negocios\
    Cada zona debe contener:

• todos los negocios de sus celdas densas\
• todos los negocios de los clusters periféricos asignados

4.  Calcular centroides de zona\
    A partir de la geometría combinada de centro + periferia.

5.  Estimar contorno aproximado (pre-polígono)\
    No es un polígono definitivo, pero debe dar una forma aproximada para el paso 5.

6.  Generar estructura final\
    Listado de zonas automáticas:

id: “zona-auto-1”\
negocios: \[...\]\
clusters: \[...\]\
sector: sector base\
centroide: lat/lng

**ENTRADAS\**
mainCenter\
Centroid del núcleo comercial

sectors\
Estructura generada por CenterSlicingEngine

clusters\
Agrupación periférica generada por PeripheryClusteringEngine

inventory\
Listado total de negocios

**SALIDAS\**
Un array de zonas automáticas. Cada elemento contiene:

zonaId\
sectorId\
negocios\
clusters\
centroid\
estructura previa de contorno (prePolygon)

**INTEGRACIONES\**
CenterDensityDetector (Paso 1)\
Base del núcleo comercial

CenterSlicingEngine (Paso 2)\
Define el esqueleto central de zonas

PeripheryClusteringEngine (Paso 3)\
Aporta clusters periféricos para completar cada zona

ZoneMapView (Paso 5)\
Usa la estructura generada en el ensamblado para dibujar las zonas automáticas

**COMPORTAMIENTO ESPERADO\**
El ZoneAssembler debe:

Producir zonas equilibradas\
Ninguna zona debe ser desproporcionadamente grande o pequeña.

Respetar la estructura radial\
Las zonas deben seguir la lógica de los sectores centrales.

Mantener coherencia espacial\
Clusters periféricos deben estar conectados lógica y geométricamente con su sector.

Ser reutilizable\
El algoritmo debe permitir recalcular a demanda las zonas automáticas ante cambios de inventario o parámetros.

**RESULTADO FINAL DEL PASO 4\**
El City Builder Automático completa la construcción de zonas reales combinando centro y periferia de manera inteligente.\
Las zonas automáticas generadas están listas para su visualización (Paso 5) y posteriores análisis, exportaciones o asignaciones a agentes.
