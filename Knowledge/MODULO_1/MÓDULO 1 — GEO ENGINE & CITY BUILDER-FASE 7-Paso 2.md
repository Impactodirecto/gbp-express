**GBP EXPRESS – CITY SCANNER Y CITY BUILDER**

**\
MÓDULO 1 — GEO ENGINE & CITY BUILDER\
FASE 7 — Exportador Avanzado\
PASO 2 — ExportTemplates**

**TIPO\**
Definición de plantillas de exportación preconfiguradas que permiten generar archivos uniformes, profesionales y estandarizados para agentes y supervisores.\
Mientras el ExportEngine convierte datos en CSV/XLSX, ExportTemplates determina **qué datos** se exportan y en qué formato lógico.

**OBJETIVO DEL PASO 2\**
Permitir que los agentes generen exportaciones instantáneas con estructuras fijas, sin necesidad de configurar columnas ni filtros manualmente.\
El sistema debe ofrecer plantillas como:

**Plantilla Zona Completa\**
Exporta todos los negocios pertenecientes a una zona automática o manual con información clave.

**Plantilla Oportunidades\**
Exporta únicamente negocios marcados con indicadores relevantes (sin web, sin teléfono, horario incompleto, rating bajo).

**Plantilla Ruta Comercial\**
Exportación lista para impresión o uso en campo, con orden sugerido de visita.

**Plantilla Informe Supervisor\**
Versión XLSX extendida para auditoría y control de calidad.

**FUNCIONALIDAD PRINCIPAL\**
ExportTemplates debe:

1.  Definir la estructura de columnas de cada plantilla\
    Columnas, orden, label opcional, transformaciones.

2.  Normalizar cada fila\
    Asegurar datos limpios y coherentes independientemente de la fuente.

3.  Integrarse con ExportEngine\
    ExportTemplates prepara los datos → ExportEngine los convierte en CSV/XLSX.

4.  Ser extensible\
    Nuevas plantillas deben poder añadirse sin tocar el motor.

5.  Garantizar uniformidad\
    Misma estructura siempre para la misma plantilla, sin variaciones según filtros.

**INTEGRACIONES\**
ExportEngine (PASO 1)\
Genera el archivo final.

ZoneAssembler / ZoneBuilderStore\
Plantillas por zona se apoyan en estas fuentes.

Indicadores del sistema\
Plantillas filtradas por oportunidades.

UI de exportación\
Usará estas plantillas para ofrecer botones directos de exportación.

**RESULTADO FINAL DEL PASO 2\**
El exportador deja de ser un motor técnico y se convierte en una **herramienta operativa profesional**.\
Los agentes pueden generar material listo para trabajar en campo, supervisores pueden obtener informes estándar y la empresa mantiene una línea coherente de entregables.

Con este paso, el sistema ya cuenta con:

• Motor de exportación\
• Plantillas estándar\
• Generación coherente para agentes y supervisores

Lo que lleva el Exportador Avanzado al nivel de un producto listo para mercado.
