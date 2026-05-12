**GBP EXPRESS – CITY SCANNER Y CITY BUILDER**

**\
MÓDULO 1 — GEO ENGINE & CITY BUILDER\
FASE 7 — Exportador Avanzado\
PASO 1 — ExportEngine**

**TIPO\**
Módulo funcional que convierte datos internos del sistema (negocios, zonas, clusters, indicadores, atributos filtrados) en **archivos exportables** en formatos estándar para trabajo real en campo:

• CSV\
• XLSX

Todo filtrado por:

• zona automática\
• zona manual\
• indicadores específicos\
• listas personalizadas

El ExportEngine será la herramienta que “saca” la información del motor interno para que los agentes puedan usarla fuera de la app.

**OBJETIVO DEL PASO 1\**
Diseñar un motor genérico de exportación que permita:

1.  Exportar negocios filtrados por zona\
    Cualquier zona manual o automática debe generar un archivo con sus negocios asociados.

2.  Exportar por indicadores\
    Ejemplos:\
    • negocios sin web\
    • negocios sin teléfono\
    • negocios con horario incompleto\
    • negocios con puntuación baja\
    • negocios marcados como “oportunidad”

3.  Exportar por vista o selección del usuario\
    Si el agente elige manualmente una lista de negocios en la UI, el motor debe poder generar la exportación.

4.  Generar XLSX (para supervisores) y CSV (para agentes)\
    El CSV es muy versátil y ligero para trabajo diario.\
    El XLSX es formal para informes y reuniones.

5.  Estandarizar encabezados, estructura y orden\
    Todos los archivos deben tener el mismo formato:

id\
nombre\
dirección\
categoría\
lat\
lng\
website\
phone\
rating\
horarioCompleto\
origenZona\
origenIndicador\
…

Lo que garantiza consistencia para el equipo.

**FUNCIONALIDAD PRINCIPAL\**
El ExportEngine debe incluir:

Filtros combinables\
• por zona\
• por clusters\
• por indicadores\
• por selección del usuario\
• por atributos (categoría, apertura, rating…)

Normalización de datos\
Verificar que todos los valores exportados vienen en string limpio, sin estructuras internas complejas.

Generación del archivo\
Versión CSV:\
• líneas simples\
• separador configurable (por defecto “,”)

Versión XLSX:\
• hojas con formato estándar\
• encabezados\
• filas limpias

Integración con UI\
El ExportEngine no tiene UI propia.\
La UI solo llama al motor pasándole:

• la lista filtrada\
• el formato deseado\
• nombre base del archivo

Ejemplo:\
Exportación de Zona Automática 3 → “zona-3.csv”.

**INTEGRACIONES\**
ZoneAssembler (Fase 6)\
Para exportar negocios por zona automática.

ZoneBuilderStore\
Para exportar zonas manuales.

Indicadores del Sistema (Fase 4)\
Para exportar listas filtradas por oportunidades.

Map UI / Inspector\
Para exportar listas basadas en selección del usuario.

**COMPORTAMIENTO ESPERADO\**
El ExportEngine debe:

Ser rápido\
Incluso exportando miles de filas.

Ser determinista\
Mismo filtro → mismo archivo.

Ser extensible\
Capaz de añadir nuevos formatos o indicadores sin tocar la lógica base.

Ser fiable\
No generar archivos corruptos o campos vacíos sin control.

**RESULTADO FINAL DEL PASO 1\**
El sistema ya es capaz de generar entregables concretos y profesionales para el equipo comercial.\
A partir de este punto, cualquier zona detectada, cualquier cluster, cualquier lista de oportunidades —puede convertirse en un archivo listo para enviar por WhatsApp, email, Drive o entregar físicamente.

Esto convierte GBP Express en una herramienta de **producción real**, no solo de análisis.
