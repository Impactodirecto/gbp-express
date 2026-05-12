**GBP EXPRESS – CITY SCANNER Y CITY BUILDER**

**\
MÓDULO 1 — GEO ENGINE & CITY BUILDER\
FASE 6 — City Builder Automático (Zone Engine)\
PASO 1 — CenterDensityDetector**

**TIPO\**
Componente de cálculo interno que analiza el inventario de negocios de la ciudad para detectar el núcleo comercial principal y las áreas de mayor concentración.\
Es un motor puramente analítico: no dibuja nada, solo calcula y devuelve estructuras de datos que se usarán en pasos posteriores del Zone Engine.

**OBJETIVO DEL PASO 1\**
Identificar las zonas de máxima densidad de negocios dentro de la ciudad para definir el “centro operativo” a partir del cual se generarán las zonas automáticas.

El CenterDensityDetector debe transformar un listado de negocios con sus coordenadas en un mapa de densidades que permita responder a preguntas como:\
Dónde se concentra la mayor parte de la actividad comercial\
Qué área debe considerarse núcleo principal\
Dónde hay subnúcleos relevantes que deban ser tenidos en cuenta en el slicing posterior

**ENTRADAS PRINCIPALES\**
El detector trabajará sobre datos ya consolidados por fases anteriores del Módulo 1:

Listado de negocios normalizado\
Id del negocio\
Coordenadas (lat, lng)\
Opcionalmente categoría o tipo de negocio

Parámetros de configuración\
Tamaño de celda o radio de análisis\
Número máximo de núcleos a detectar (por defecto uno principal)\
Umbrales mínimos de densidad para considerar una zona como núcleo

**SALIDAS ESPERADAS\**
El CenterDensityDetector no devuelve polígonos completos todavía, sino estructuras base para que el motor posterior pueda operar:

**Puntos de densidad máxima\**
Uno o varios centroides con sus coordenadas y nivel de densidad.

**Celdas o clusters densos\**
Listado de “celdas” o grupos con contadores de negocios asociados.

**Métrica de densidad normalizada\**
Valores relativos para poder comparar diferentes ciudades o distintas ejecuciones en una misma ciudad.

**ENFOQUE DE CÁLCULO\**
A nivel lógico, este paso puede implementarse mediante:

**Cuadrícula o grilla\**
Dividir el área de la ciudad en celdas regulares y contar cuántos negocios caen en cada celda.

**Clustering\**
Aplicar agrupación simple (por ejemplo, clustering basado en distancia) para detectar grupos compactos de negocios.

**Selección del núcleo\**
Escoger la celda o cluster con mayor densidad como núcleo principal.\
Opcionalmente, detectar también núcleos secundarios si la ciudad lo requiere.

**INTEGRACIONES CON OTRAS PARTES DEL SISTEMA\**
CityInventory / BusinessIndexEngine\
Aporta el listado de negocios y sus coordenadas.

**CenterSlicingEngine (Paso 2)\**
Utilizará el núcleo detectado como punto de referencia para segmentar el centro en porciones equilibradas.

**PeripheryClusteringEngine (Paso 3)\**
Necesitará saber cuál es el núcleo para distinguir entre “centro” y “periferia”.

**ZoneAssembler (Paso 4)\**
Terminará combinando el centro identificado con sus zonas de influencia en la periferia.

**COMPORTAMIENTO ESPERADO\**
El CenterDensityDetector debe:

Ser determinista con los mismos datos de entrada\
Si se repite el cálculo con la misma ciudad y mismos parámetros, debe devolver el mismo núcleo.

**Tolerar ruido\**
Negocios aislados no deben alterar el núcleo principal.

**Ser parametrizable\**
Permitir que, en versiones futuras, se ajusten el tamaño de celda, umbrales y número de núcleos sin reescribir la lógica central.

**RESULTADO FINAL DEL PASO 1\**
Con este paso, el sistema es capaz de localizar el núcleo comercial de la ciudad de forma automática y consistente.\
Esto convierte el inventario de negocios en una estructura preparada para el Zone Engine, permitiendo que las siguientes etapas (slicing del centro, clustering de periferia y ensamblaje final de zonas) trabajen sobre una base sólida y objetiva.

A partir de aquí, el Zone Engine ya tiene un “punto de partida inteligente” para dividir y construir zonas automáticas.
