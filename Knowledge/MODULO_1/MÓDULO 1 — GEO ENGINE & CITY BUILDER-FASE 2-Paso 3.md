**GBP EXPRESS – CITY SCANNER Y ZONE ENGINE\**

**MÓDULO 1 — GEO ENGINE & CITY BUILDER\
FASE 2 — Inventario General\
PASO 3 — CityExportEngine (Exportación CSV + Listado Plano de Negocios)**

**Objetivo:**\
Permitir al operador exportar la base de datos de negocios de una ciudad a CSV.\
Este módulo será clave para:

- Externalizar datos a Excel

- Crear reportes de auditoría

- Facilitar análisis externos

- Enviar listados a agentes

- Probar integraciones con otros módulos (CRM, Portal Agentes)

**Funciones del módulo:**

1.  Recoger todos los negocios de la ciudad

2.  Convertirlos en un listado plano

3.  Normalizar texto (limpieza de caracteres, nulos, etc.)

4.  Generar un CSV con formato estándar:

5.  idNegocio;nombre;direccion;telefono;web;rating;flags...

6.  Guardar archivo en:

7.  /exports/city-export-\<timestamp\>.csv

**Archivos del paso:**

- **Nuevo archivo:**\
  backend/geo/CityExportEngine.ts\
  (PASO simple → sin subpasos)

- **Posterior (FASE 2 — PASO 4):**\
  UI de exportación (CityExportView)\
  → llegará en el siguiente paso, no en este.
