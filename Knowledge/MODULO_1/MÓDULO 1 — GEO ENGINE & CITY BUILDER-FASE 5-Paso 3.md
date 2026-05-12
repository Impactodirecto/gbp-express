**GBP EXPRESS – CITY SCANNER Y CITY BUILDER\**

**MÓDULO 1 — GEO ENGINE & CITY BUILDER\
FASE 5 — City Builder Manual\
PASO 3 — Crear Zona desde Punto Seleccionado**

**TIPO\**
Implementación funcional que permite convertir el punto capturado por el Zone Inspector en una zona manual dentro del City Builder.

**OBJETIVO DEL PASO 3\**
El objetivo es proporcionar una acción directa que transforme las coordenadas seleccionadas por el usuario en el mapa en una nueva zona almacenada en el ZoneBuilderStore.\
Esta es la primera interacción real entre:

• ZoneInspectorStore (dónde está el punto seleccionado)\
• ZoneBuilderStore (dónde se almacenan las zonas creadas)\
• ZoneBuilderPanel (dónde se visualizan y gestionan)

**FLUJO OPERATIVO**

1.  El usuario activa el Zone Inspector.

2.  Al hacer clic en el mapa, el Inspector almacena lat/lng.

3.  En el ZoneBuilderPanel aparece un botón:\
    Crear zona desde punto seleccionado

4.  Si hay un punto disponible, el sistema genera una zona con estructura mínima:\
    • id único\
    • nombre autogenerado\
    • tipo: point-zone\
    • coords: lat/lng actuales\
    • polygon: null\
    • createdAt: timestamp ISO

5.  Se registra en el ZoneBuilderStore.

6.  La zona aparece inmediatamente en el panel.

**CONDICIONES DE SEGURIDAD\**
Si el Inspector no está activo\
No se debe crear la zona.\
Debe ignorarse o mostrar advertencia interna (según implementación futura).

Si no hay punto seleccionado\
No se crea zona.\
El sistema debe comprobar que coords exista.

Si el usuario intenta crear zonas demasiado rápido\
El store debe manejar múltiples llamadas sin romper la estructura.

**INTEGRACIONES\**
ZoneInspectorStore\
Provee coords al Panel.

ZoneBuilderStore\
Recibe la zona nueva mediante addZone().

ZoneBuilderPanel\
Provee el botón de acción y actualiza la vista automáticamente.

Mapa (GbpMapView)\
Aún no dibuja la zona, esto ocurre en el Paso 5.

**RESULTADO FINAL DEL PASO 3\**
El sistema ya permite crear zonas reales a partir de puntos del mapa.\
Esto establece el primer ladrillo del City Builder Manual y permite avanzar a pasos más complejos:

Paso 4: Editor de Polígonos\
Paso 5: Render persistente\
Paso 6: Validaciones
