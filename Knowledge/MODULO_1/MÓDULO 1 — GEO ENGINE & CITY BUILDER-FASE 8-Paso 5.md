**GBP EXPRESS – CITY SCANNER Y CITY BUILDER\**

**MÓDULO 1 — GEO ENGINE & CITY BUILDER\
FASE 8 — Refinamiento Total\
PASO 5 — TestEngineSuite (Batería de Pruebas Internas)**

**TIPO\**
Módulo técnico dedicado a ejecutar pruebas completas sobre todos los motores del Módulo 1.\
Este paso garantiza que el sistema opera correctamente con inventarios grandes, zonas complejas, y datos reales de campo.

Se genera archivo: **TestEngineSuite.ts**

**OBJETIVO DEL PASO 5**

Validar de principio a fin el funcionamiento del Módulo 1 mediante un conjunto de pruebas internas que verifiquen:

• integridad del inventario\
• coherencia de los cálculos del Zone Engine\
• precisión de centroides\
• zonas válidas y no vacías\
• polígonos funcionales\
• clusters consistentes\
• sectores correctamente asignados\
• rendimiento aceptable bajo carga\
• funcionamiento correcto del cache\
• validez de los datos exportados

Este paso es imprescindible para preparar el Módulo 1 para producción real.

**FUNCIONES PRINCIPALES DEL TEST SUITE**

1.  **Validación de Zonas Automáticas**\
    Comprueba que todas las zonas:\
    • tienen centroides válidos\
    • contienen negocios\
    • no generan geometría degenerada\
    • respetan la segmentación del centro

2.  **Validación de Zonas Manuales**\
    Verifica que:\
    • polígonos tengan mínimo 3 vértices\
    • no existan duplicaciones\
    • las coordenadas sean válidas\
    • el store esté consistente

3.  **Validación del Inventario**\
    Comprueba:\
    • negocios sin coordenadas\
    • datos incompletos\
    • duplicados en inventario\
    • categorías incoherentes

4.  **Performance Checks**\
    Evalúa rendimiento del motor en escenarios con:\
    • 500 negocios\
    • 2.000 negocios\
    • 10.000 negocios

Mide tiempos en:\
• clustering\
• slicing\
• ensamblaje final\
• generación de hulls

5.  **Validación de Exportaciones**\
    Comprueba que:\
    • todas las columnas existen\
    • no hay valores incorrectos\
    • la estructura respeta la plantilla\
    • el archivo final es legible

6.  **Revisión del Cache**\
    Garantiza que el cache:\
    • devuelve datos correctos\
    • invalida cuando debe\
    • no genera inconsistencias

**INTEGRACIONES**

Este Test Suite evalúa:

• EngineCache\
• EngineValidator\
• CenterDensityDetector\
• CenterSlicingEngine\
• PeripheryClusteringEngine\
• ZoneAssembler\
• ZoneMapView (solo validación lógica)\
• ExportEngine\
• ExportTemplates\
• ZoneBuilderStore

Es la validación más extensa del Módulo 1.

**RESULTADO FINAL DEL PASO 5**

Al finalizar este paso:

• Sabemos que el motor completo funciona de manera correctísima\
• Detectamos cualquier incoherencia residual\
• Tenemos métricas reales de rendimiento\
• Podemos optimizar cuellos de botella antes de producción\
• El sistema queda certificado para uso real por agentes

Este paso es obligatorio para declarar el Módulo 1 como versión estable.
