**GBP EXPRESS – CITY SCANNER Y CITY BUILDER**

**\
MÓDULO 1 — GEO ENGINE & CITY BUILDER\
FASE 6 — City Builder Automático (Zone Engine)\
PASO 2 — CenterSlicingEngine**

**TIPO\**
Motor analítico que divide el núcleo comercial detectado en el Paso 1 en varias porciones radiales equilibradas.\
Estas porciones representan el “centro segmentado” desde el cual se estructurarán las futuras zonas automáticas.

**OBJETIVO DEL PASO 2\**
Una vez localizado el núcleo principal de densidad, necesitamos dividir ese centro en partes equitativas que permitan asignar tráfico y carga de trabajo de forma homogénea cuando armemos las zonas finales.

El objetivo es producir una estructura de “rebanadas” o sectores que:

Delimiten el centro de la ciudad en porciones manejables\
Sean aproximadamente equivalentes en área o densidad\
Puedan servir como puntos de unión con la periferia\
Sean reutilizables por el ZoneAssembler (Paso 4)

El Slicing define la geometría preliminar del centro urbano.

**FUNCIONALIDAD PRINCIPAL\**
El CenterSlicingEngine debe:

Tomar como entrada\
El mainCenter (lat/lng) calculado en el Paso 1\
Los DensityCells del núcleo o subnúcleos\
Parámetros adicionales como número de sectores

Definir un radio de influencia\
Basado en las celdas densas, su proximidad y dispersión.

Segmentar el área alrededor del núcleo\
Dividir el círculo conceptual en sectores según el número de zonas deseadas.

Asignar celdas densas a cada sector\
Cada celda se asigna al sector cuya dirección angular coincide con su vector desde el mainCenter.

Generar sectores equilibrados\
Cada sector tendrá una cantidad aproximada de actividad similar, lo que permite equilibrar geográficamente la carga futura de los agentes.

**ENTRADAS\**
mainCenter: punto definido en el Paso 1\
cells: lista de celdas densas\
numSlices: número de sectores deseados (por ejemplo, 4, 6 u 8)

**SALIDAS\**
Lista de sectores con:

id del sector\
ángulo inicial y final\
celdas asignadas\
densidad total del sector\
centroide estimado (promedio del sector)

Esto no genera polígonos definitivos todavía.\
Eso se hará en el Paso 4 (ZoneAssembler).

**INTEGRACIONES\**
CenterDensityDetector\
Aporta la ubicación del núcleo y las celdas densas.

PeripheryClusteringEngine (Paso 3)\
Se integrará con estos sectores para unir periferia con centro.

ZoneAssembler (Paso 4)\
Combinación final de sectores + clusters periféricos → Zonas automáticas.

**COMPORTAMIENTO ESPERADO\**
El slicing debe:

Ser determinista\
Unos mismos datos dan siempre los mismos sectores.

Ser equitativo\
Las porciones deben representar un reparto lógico de la densidad central.

Ser flexible\
Permitir aumentar o reducir numSlices sin reescribir la lógica.

Ser rápido\
Debe ejecutarse en milisegundos incluso con miles de negocios.

**RESULTADO FINAL DEL PASO 2\**
La ciudad queda estructurada en sectores radiales que representan un centro dividido de forma equilibrada.\
A partir de estos sectores será posible:

Agrupar periferia por afinidad direccional (Paso 3)\
Armar zonas automáticas uniendo centro y periferia (Paso 4)\
Visualizar sectores sobre el mapa (Paso 5)

El Zone Engine tiene ahora la base geométrica para avanzar hacia la construcción automática de zonas.
