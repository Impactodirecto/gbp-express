**GBP EXPRESS – CITY SCANNER Y CITY BUILDER**

**\
MÓDULO 1 — GEO ENGINE & CITY BUILDER\
FASE 6 — City Builder Automático (Zone Engine)\
PASO 3 — PeripheryClusteringEngine**

**TIPO\**
Motor de agrupación que analiza todos los negocios situados fuera del núcleo comercial y los organiza en clusters coherentes basados en su proximidad y orientación.

**OBJETIVO DEL PASO 3\**
Crear grupos naturales de negocios en la periferia para que, posteriormente, cada cluster pueda ser asignado al sector central correspondiente durante el ensamblaje de zonas automáticas.

En otras palabras:\
• El Paso 1 detecta el centro\
• El Paso 2 divide el centro en sectores radiales\
• El Paso 3 agrupa “lo que queda fuera” en zonas de afinidad espacial\
• El Paso 4 ensamblará centro + periferia

El PeripheryClusteringEngine permite completar la lectura de la ciudad más allá del núcleo.

**FUNCIONALIDAD PRINCIPAL\**
El motor debe:

1.  Identificar los negocios que NO pertenecen a celdas densas\
    Todo negocio cuya celda no cumpla el umbral de densidad mínima es considerado periferia.

2.  Agrupar negocios periféricos por proximidad\
    Se recomienda un clustering simple de tipo “distance threshold” (distancia máxima entre puntos para pertenecer al mismo cluster).

3.  Calcular centroides de clusters\
    Cada cluster debe tener un punto representativo utilizado en el Paso 4.

4.  Asociar cada cluster a un sector central\
    La asociación se basa en:\
    • Dirección angular respecto al mainCenter\
    • Sector cuya dirección coincide más estrechamente\
    Esto crea una unión natural entre centro y periferia.

5.  Generar estructura de salida\
    Cada cluster debe incluir:\
    • id\
    • centroid\
    • lista de negocios\
    • densidad relativa\
    • sector asignado (se completará en Paso 4)

**ENTRADAS\**
BusinessesPeriphery\
Listado de negocios fuera del núcleo\
(mainCenter y cells provienen del Paso 1)

SectorGeometry\
Lista de sectores generados en el Paso 2

Parámetros\
• distancia máxima entre puntos por cluster\
• densidad mínima para validar un cluster\
• número máximo de clusters (opcional)

**SALIDAS\**
Clusters periféricos:

clusterId\
centroid lat/lng\
businesses: \[...array de negocios\]\
sectorCandidate: índice del sector más cercano

**INTEGRACIONES\**
CenterDensityDetector (Paso 1)\
Define qué negocios forman parte de la periferia.

CenterSlicingEngine (Paso 2)\
Proporciona la geometría de sectores radiales para asociar cada cluster a un sector.

ZoneAssembler (Paso 4)\
Usará cada cluster asignado para formar las zonas automáticas completas.

**COMPORTAMIENTO ESPERADO\**
El motor debe producir clusters que:

No sean demasiado pequeños\
Clusters con 1 negocio pueden descartarse o fusionarse.

No sean demasiado grandes\
Evitar “clusters gigantes” que abarquen demasiada área.

Sean coherentes geográficamente\
Cada cluster debe representar realmente una unidad espacial lógica.

Sean asignables a un sector\
Cada cluster debe tener un sector candidato claro.

**RESULTADO FINAL DEL PASO 3\**
La ciudad ya está completamente analizada en dos niveles:

Centro dividido en sectores radiales (Paso 2)\
Periferia agrupada en clusters compactos (Paso 3)

Este es uno de los momentos clave del City Builder Automático:\
El sistema ya entiende la ciudad como un conjunto de unidades espaciales preparadas para ensamblarse en zonas reales.
