**GBP EXPRESS**

**CITY SCANNER Y CITY ENGINE**

**MÓDULO 2 — ZONE MAPS PARA AGENTES\**

**FASE 1 — Visualización Profesional\**

**PASO 1 — Carga de zona asignada**

**TIPO\**
Paso funcional que habilita la carga precisa de una zona asignada al agente, incluyendo la información básica necesaria para renderizar su entorno de trabajo.

**OBJETIVO DEL PASO 1\**
Permitir que el agente, al abrir la vista profesional, cargue automáticamente:

• la zona asignada\
• el polígono de esa zona\
• el listado de negocios contenidos\
• metadatos asociados (categoría, estado, indicadores)\
• configuraciones visuales para mapa y panel lateral

Este paso prepara el escenario para la visualización completa de zona en el mapa.

**FUNCIONALIDAD PRINCIPAL**

1.  Identificación de la zona asignada\
    La vista recibirá un zoneId que determina qué zona debe cargarse.\
    Se carga desde:

• ruta interna\
• selección previa\
• asignación desde panel supervisor\
• o desde una llamada directa del sistema

2.  Lectura de datos de zona\
    El motor debe obtener:

• polígono\
• centroides\
• límites\
• negocios incluidos\
• indicadores específicos (sin web, huérfano, incompleto…)

3.  Sincronización inicial de mapa + listado\
    La carga prepara ambos paneles:

• Leaflet (mapa)\
• Sidebar/Listado (panel lateral)

4.  Normalización de datos\
    Para evitar errores en el render:

• nombres\
• coordenadas\
• estado del negocio\
• categoría\
• código interno

Se limpian antes de entrar al mapa y al listado.

5.  Preparación para pins, polígonos y sidebar\
    Este paso deja los datos listos para:

• colocación de pins\
• coloración por categoría o estado\
• render del polígono de zona\
• activación de capas\
• sincronización entre mapa ↔ listado

**INTEGRACIONES\**
Este paso conecta con:

• ZoneStore (asignación de zona actual)\
• BusinessStore (inventario filtrado por zona)\
• CityBuilder (uso del polígono generado en Módulo 1)\
• Leaflet Renderer (para Fase 1 – Paso 2)\
• Sidebar Renderer (para Fase 1 – Paso 4)

**SUBPASO 1.1** **—** **zoneViewStore.ts**\
Este archivo constituye el núcleo del estado interno del Módulo 2.\
Actúa como gestor centralizado de la “Zona Activa” que ve el agente.

Su función principal es mantener sincronizada:

• la zona asignada\
• el polígono correspondiente\
• el listado de negocios que pertenecen a la zona\
• los indicadores asociados\
• el estado de carga y error\
• cualquier metadato adicional necesario para el mapa y el sidebar

Este store es imprescindible porque permite que todos los componentes del Módulo 2 (mapa, sidebar, tooltip, listados y capas visuales) consuman la información de forma coherente y reactiva.

**El diseño del store debe permitir:**

• cargar una zona completa mediante ZoneDataLoader\
• limpiar la zona cuando se cambie de vista\
• actualizar indicadores internos\
• disparar actualizaciones automáticas de UI

Una mala gestión aquí provocaría desincronización entre mapa y listado, por lo que este store se convierte en pilar técnico del módulo.

**SUBPASO 1.2** — **ZoneDataLoader.ts**\
Este servicio encapsula toda la lógica necesaria para cargar la zona asignada al agente.\
Es la capa intermedia entre la fuente de datos (almacenamiento del sistema, backend o dataset local) y el zoneViewStore.

**Las responsabilidades de este servicio son:**

• recibir un zoneId\
• localizar la zona correspondiente\
• obtener su polígono\
• obtener el conjunto de negocios pertenecientes a la zona\
• normalizar la estructura de datos\
• detectar inconsistencias básicas\
• devolver un objeto ZoneViewData completamente preparado para la UI

Este servicio evita que la vista o los componentes deban conocer detalles de obtención o preparación de los datos, manteniendo el sistema modular y escalable.

**Además, permite implementar en el futuro:**

• carga desde backend real\
• carga desde almacenamiento offline\
• carga desde escenarios supervisados\
• pruebas internas con datos simulados

**El ZoneDataLoader es crítico para mantener integridad, limpieza de datos y separación lógica entre zonas y negocios.**

**SUBPASO 1.3 — Extensión de GbpMapView.tsx**\
En este subpaso se amplía el componente GbpMapView para permitir que la vista profesional reciba información adicional de la zona activa y pueda operar con ella en pasos posteriores.

La modificación no añade todavía renderizado de polígonos ni capas visuales, pero sí establece:

• un nuevo prop opcional llamado activeZone\
• capacidad del mapa para recibir el polígono y negocios asociados\
• preparación de la infraestructura para dibujar la zona en PASO 5\
• coherencia con el store zoneViewStore\
• alineación con los tipos definidos en ZoneViewTypes.ts

Esta ampliación asegura que el mapa queda preparado para incorporar el polígono, pins profesionales y capas activables en los pasos posteriores del Módulo 2.

**SUBPASO 1.4 — ZoneViewTypes.ts\**
Este archivo define todos los tipos y estructuras de datos que utilizará el Módulo 2 en la vista profesional de zonas.\
Permite que los componentes, servicios y stores trabajen con un modelo consistente y estrictamente tipado.

**Las responsabilidades del archivo incluyen:**

• definir la forma exacta del polígono de una zona\
• definir la estructura de un negocio dentro de la zona\
• definir los estados operativos que puede tener un negocio (completo, incompleto, huérfano…)\
• definir la estructura final de ZoneViewData que consume el mapa y el sidebar\
• asegurar compatibilidad total entre ZoneDataLoader, zoneViewStore, GbpMapView y futuros módulos

Este archivo evita errores de tipado, inconsistencias y divergencias entre módulos.\
Es un componente esencial para garantizar la calidad del sistema y la evolución futura del motor profesional de zonas.

**ESTADO FINAL DEL PASO 1\**
La interfaz queda preparada para mostrar la zona asignada con todos sus datos sincronizados, lista para activar:

• pins con colores\
• tooltip con código interno\
• sidebar profesional\
• polígono de zona\
• capas activables

El agente puede visualizar de inmediato su zona y empezar a trabajar.
