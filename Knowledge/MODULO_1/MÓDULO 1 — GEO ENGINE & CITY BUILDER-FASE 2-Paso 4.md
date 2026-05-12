**GBP EXPRESS – CITY SCANNER Y ZONE ENGINE\**

**MÓDULO 1 — GEO ENGINE & CITY BUILDER\
FASE 2 — Inventario General\
PASO 4 — CityExportView (UI para exportación CSV)**

**Tipo de paso:**\
Paso simple (1 archivo → sin subpasos)

**Objetivo:**\
Crear una interfaz sencilla que permita al operador exportar con un clic el inventario completo de negocios de la ciudad a un archivo CSV, usando el motor que acabamos de implementar (CityExportEngine).

Esta UI será parte del flujo normal del City Scanner, permitiendo:

- Exportar listados para Excel

- Crear repositorios manuales de auditoría

- Enviar listados a agentes o socios

- Revisar grandes volúmenes de datos fuera de la app

**FUNCIONES QUE SE IMPLEMENTARÁN**

**1. Botón “Exportar CSV”**

Al pulsarlo:

const ruta = CityExportEngine.exportarCSV("C-DEFAULT")

- Se ejecuta la exportación

- Recibe la ruta generada

- Muestra confirmación al usuario

- (Opcional) Abrir la carpeta contenedora automáticamente\
  → Para ahora no lo implementamos, por simplicidad.

**2. Mostrar información mínima**

Después de exportar:

- Mensaje: “Exportado en: ruta-del-archivo.csv”

- (Se añadirá estilo más adelante según tu roadmap visual)

**3. Integración en el router**

Añadiremos ruta:

/export

**ARCHIVOS A CREAR/MODIFICAR**

**A) Nuevo archivo**

apps/desktop/src/screens/CityExportView.tsx

**B) Modificación de App.tsx**

Añadir la ruta /export

**RESULTADO FINAL DEL PASO 4**

Se habilita oficialmente la exportación del inventario desde una página dedicada.
