**GBP EXPRESS – CITY SCANNER Y CITY BUILDER\**

**MÓDULO 1 — GEO ENGINE & CITY BUILDER\
FASE 5 — City Builder Manual\
PASO 6 — Validación y Reglas de Coherencia**

**TIPO\**
Implementación de reglas internas que garantizan que las zonas manuales creadas por el usuario sean válidas, coherentes y no entren en conflicto entre sí ni con el mapa.

Este paso funciona como un filtro lógico interno que protege el motor de zonas contra estructuras mal definidas.

**OBJETIVO DEL PASO 6\**
Establecer las normas mínimas que debe cumplir cualquier zona manual antes de ser procesada o integrada en fases posteriores del sistema, como:

• Render persistente\
• Editor avanzado\
• Zone Engine automático (Fase 6)\
• Exportaciones\
• Comparativa entre zonas automáticas y manuales

Este paso garantiza que las zonas manuales creadas por el usuario tengan sentido geográfico y sean utilizables a nivel operativo.

**REGLAS PRINCIPALES DE VALIDACIÓN\**
Una zona solo se considera válida si cumple estas reglas:

1.  Estructura mínima según tipo\
    • point-zone → debe tener coords válidas\
    • polygon-zone → debe tener al menos 3 vértices

2.  Polígonos cerrados\
    Aunque Leaflet los cierre automáticamente, el sistema debe verificar que los vértices formen una estructura cerrada real y bien definida.

3.  No permitir polígonos degenerados\
    Ejemplos:\
    • Tres puntos en línea recta\
    • Polígono sin área\
    • Duplicación de vértices consecutivos

4.  No permitir zonas vacías\
    Cualquier zona sin coords ni polígono debe ser eliminada o marcada como inválida.

5.  Duplicación de zonas prohibida\
    No se permiten dos zonas manuales con la misma geometría.\
    Debe detectarse si el usuario intenta recrear una zona idéntica.

6.  Detección de solapamiento básico\
    No es necesario un análisis GIS avanzado, pero el sistema debe evitar que dos zonas manuales prácticamente ocupen la misma área.\
    Un aviso interno será suficiente en esta fase.

7.  Nombres obligatorios\
    Una zona no puede quedar sin nombre.\
    Si el usuario borra el nombre, debe regenerarse uno válido.

**INTEGRACIONES NECESARIAS\**
ZoneBuilderStore\
La validación se ejecuta cuando se crea, actualiza o edita una zona.

ZoneBuilderPanel\
Debe reflejar si una zona no es válida, incluso si el usuario la creó.

PolygonEditor\
Debe respetar las reglas básicas para no producir polígonos corruptos.

RenderManualZones\
Solo dibuja zonas previamente verificadas.

**COMPORTAMIENTO ESPERADO\**
El sistema debe reaccionar en tiempo real:

• Cuando se crea una zona\
• Cuando se edita el polígono\
• Cuando se renombra\
• Cuando se elimina\
• Cuando se re-renderiza el mapa

Si una zona no pasa la validación, el sistema aplicará una de estas acciones según el caso:

• Cancelar la creación\
• Ajustar automáticamente la estructura\
• Regenerar nombre\
• Mostrar aviso interno\
• Limpiar zonas inválidas en segundo plano

**RESULTADO FINAL DEL PASO 6\**
El City Builder Manual queda completamente preparado para operar con zonas manuales fiables y coherentes.

A partir de este paso, el sistema entra en una fase más avanzada, listo para recibir:

• El Zone Engine automático (Fase 6)\
• Exportaciones avanzadas\
• Integración con el Módulo 2\
• Funciones de análisis y ensamblaje de zonas

La Fase 5 queda oficialmente completada.
