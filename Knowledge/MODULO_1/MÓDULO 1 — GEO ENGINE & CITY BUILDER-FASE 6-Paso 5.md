**GBP EXPRESS – CITY SCANNER Y CITY BUILDER**

**\
MÓDULO 1 — GEO ENGINE & CITY BUILDER\
FASE 6 — City Builder Automático (Zone Engine)\
PASO 5 — ZoneMapView**

**TIPO\**
Componente de visualización encargado de renderizar sobre el mapa todas las zonas automáticas generadas por el ZoneAssembler.\
Representa la culminación gráfica del Zone Engine.

**OBJETIVO DEL PASO 5\**
Mostrar en mapa las zonas automáticas completas, combinando:

• Sector central\
• Clusters periféricos\
• Negocios asociados\
• Centroides\
• Pre-polígonos aproximados

El objetivo es que el usuario pueda ver claramente cómo la ciudad ha quedado estructurada en zonas sin intervención manual.

**FUNCIONALIDAD PRINCIPAL\**
ZoneMapView debe:

Recibir como entrada\
• mainCenter\
• sectors\
• clusters\
• zonas ensambladas\
• parámetros opcionales de estilo

Construir polígonos aproximados\
Usando las celdas del centro + centroides de clusters periféricos, el módulo debe generar contornos simples para representar cada zona automática.

Renderizar cada zona\
Cada zona se dibuja como un polígono con:

color distintivo\
borde marcador\
transparencia equilibrada\
label flotante con su identificador

Renderizar centroides (opcional)\
Cada zona puede mostrar su punto central como referencia útil.

Limpiar representación anterior\
Cuando se recalculan zonas, el render previo debe desaparecer y reemplazarse por uno nuevo.

Mantener compatibilidad con RenderManualZones\
Ambos renderizadores pueden coexistir, uno para zonas manuales, otro para automáticas.

**INTEGRACIONES\**
ZoneAssembler (Paso 4)\
Aporta las zonas completas y listas para dibujar.

Leaflet\
Motor de render sobre mapa.

GbpMapView\
Punto donde se instancian o cargan los renderizadores geoespaciales.

Opcional: ZoneBuilderStore\
Puede superponerse la vista manual y automática para comparativa.

**SALIDAS\**
No devuelve datos.\
Produce representación visual sobre el mapa.

**COMPORTAMIENTO ESPERADO\**
La vista debe:

Ser clara\
Zonas bien diferenciadas entre sí.

Ser eficiente\
Debe poder renderizar muchas zonas sin ralentizar la app.

Ser actualizable\
Si se vuelven a calcular zonas automáticas, debe refrescar al instante.

Ser interpretable\
Un usuario debe entender de un vistazo la estructura automática generada.

**RESULTADO FINAL DEL PASO 5\**
El City Builder Automático queda completamente funcional y visible.\
Las zonas automáticas generadas por el motor interno ya pueden visualizarse, inspeccionarse y compararse con las zonas manuales del usuario.

El módulo queda oficialmente preparado para:

• exportaciones\
• análisis\
• estudio de balance territorial\
• asignación automática de zonas a agentes\
• comparativa manual vs automático\
• validaciones finales del sistema

**La Fase 6 queda completada.**
