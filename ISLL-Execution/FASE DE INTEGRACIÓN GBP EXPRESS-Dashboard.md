────────────────────────────────────────\
**FASE DE INTEGRACIÓN GBP EXPRESS\**
────────────────────────────────────────

Yang,\
La app ya está **operativa**, ya levanta correctamente el frontend y el backend Tauri después de una depuración profunda del entorno, rutas y configuración.\
A partir de este punto, tu responsabilidad es **integrar las funcionalidades restantes**, mientras yo (David) me ocuparé del **diseño completo del dashboard y sus interfaces**.

A continuación tienes el desglose preciso y técnico de lo que debes implementar.

────────────────────────────────────────

1.  NUEVA ARQUITECTURA DE MAPA + PANELES\
    ────────────────────────────────────────

Se añadirá una vista llamada **/explorer** o similar (elige la ruta que consideres más limpia).\
Esta vista debe incluir:

**1.1. Layout dividido en dos columnas**

- **Columna izquierda (Panel de Control – Control Panel)**\
  Contendrá:

  - Selector de zona

  - Input de ciudad / zona / dirección

  - Input de *categoría* (restaurantes, clínicas, etc)

  - Input de *negocio específico* (opcional)

  - Input para introducir *URL de Google Maps* (modo coordenadas)

  - Selectores de filtros

- **Columna derecha (Mapa)**\
  Un iframe embebido de **Google Maps** cargado dinámicamente según la URL o coordenadas seleccionadas.\
  El mapa debe manejar los “pins” personalizados integrados abajo.

**1.2. Guardado de zonas**

Implementar un botón **Guardar Zona**, que:

- Guarda la zona bajo un nombre asignado por Rafa.

- Permite asociarla a un **agente**.

- Utiliza un archivo Excel ubicado en una ruta fija dentro del proyecto (Rafa ya la definirá) para mapear:\
  agente → zonas asignadas.

Debes implementar un **lector y escritor Excel simple** (xlsx) en el backend Tauri.

────────────────────────────────────────\
2. FILTROS QUE DEBEN FUNCIONAR\
────────────────────────────────────────

Todos independientes y combinables entre sí:

1.  **Filtro por categoría**

    - Restaurantes

    - Clínicas dentales

    - Tiendas

    - Etc.\
      *Debe aplicar el pin “category”.*

2.  **Filtro de fichas huérfanas**\
    Detectar negocios sin “Propietario verificado”.\
    *Aplicar pin “orphan”.*

3.  **Filtro rating**\
    Mostrar negocios con media \< 4.0\
    *Aplicar pin “lowrating”.*

4.  **Filtro "sin web"**\
    Negocios sin URL en Google.\
    *Aplicar pin “noweb”.*

5.  **Filtro “clientes”**\
    Mostrar únicamente los negocios marcados como clientes.\
    *Aplicar pin “client”*

6.  **Selector: mostrar pins nativos de Google**\
    Checkbox:

    - Si está ON → Se muestran pines Google + nuestros pines.

    - Si está OFF → Solo nuestros pines personalizados.

────────────────────────────────────────\
3. INTEGRACIÓN DE LOS PINES PERSONALIZADOS\
────────────────────────────────────────

Rafa ya creó todos los pines y los dejó en el directorio correspondiente.

**3.1. Tamaños definitivos**

- **Large:** 48×60 px

- **Small:** 28×35 px

Los tipos:

1.  pin_client_large.png\
    pin_client_small.png

2.  pin_orphan_large.png\
    pin_orphan_small.png

3.  pin_category_large.png\
    pin_category_small.png

4.  pin_claimed_large.png\
    pin_claimed_small.png

5.  pin_noweb_large.png\
    pin_noweb_small.png

6.  pin_lowrating_large.png\
    pin_lowrating_small.png

**3.2. Integración técnica**

- Los pines deben ser integrados como **iconos personalizados en el mapa**.

- Debes registrar todos los nombres de archivo para que el frontend pueda solicitarlos según el filtro activo.

- El zoom del mapa debe alternar automáticamente entre small ↔ large según nivel de zoom.

- Crear un módulo JS/TS:\
  /components/map/pinManager.ts\
  con funciones tipo:

getPin(category: string, zoomLevel: number): string

que devuelva la ruta del pin correcto.

────────────────────────────────────────\
4. LÓGICA DE BÚSQUEDA Y RASTREO\
────────────────────────────────────────

**4.1 Modo “por ciudad / zona”**

- Input: ciudad o barrio

- Llamar al backend (Rust) que use la API de Google Places / Google Business para obtener negocios según categoría y coordenadas centrales.

**4.2 Modo “por URL”**

- Si Rafa pega una URL real de Google Maps, debes extraer las coordenadas:

  - !3d → lat

  - !4d → lng

- Usar esas coordenadas como centro de búsqueda.

**4.3 Modo “por actividad”**

- Simplemente aplicar category + coordenadas → lista de negocios.

Toda la lógica debe devolver:

\[{

id,

name,

category,

rating,

reviews,

website,

claimed: boolean,

lat, lng,

isClient: boolean

}\]

────────────────────────────────────────\
5. EXPORTACIONES (CSV, PDF, DOCX)\
────────────────────────────────────────

En el panel inferior:

- Exportar resultados a **CSV** (obligatorio)

- Exportar a **PDF** mediante print-to-pdf desde Tauri (opcional pero fácil)

- Exportar a **Word DOCX** (si lo ves viable con una librería Rust o JS)

────────────────────────────────────────\
6. COORDINACIÓN ENTRE DAVID Y YANG\
────────────────────────────────────────

Yo (David) me encargo del **diseño del dashboard**, CSS, estructura visual, layout del panel y mapa.

Tú (Yang) debes:

- Implementar toda la funcionalidad del mapa

- Pin Manager

- Lectura / escritura Excel

- Integración de Zona + Agentes

- Filtros backend + frontend

- Rutas nuevas

- Sistema para mostrar / ocultar pines Google

- Obtención de negocios vía API o scraping permitido

- Motor de búsqueda

Necesitamos que uses **nombres de funciones claros y estables**, para no romper compatibilidad con el dashboard.

Usa nomenclatura fija:

getBusinessesByZone()

getBusinessesByCoordinates()

getBusinessesByUrl()

getBusinessesByCategory()

filterOrphans()

filterLowRating()

filterNoWeb()

filterClients()

saveZone()

loadZones()

assignAgentToZone()

────────────────────────────────────────\
7. ESTADO ACTUAL\
────────────────────────────────────────

- El frontend **ya carga bien**.

- Tauri ya está funcionando con su versión correcta.

- Estructura reparada, duplicidades eliminadas.

- Pines preparados por Rafa.

- Listo para que empieces a integrar.

────────────────────────────────────────\
FIN DEL INFORME\
────────────────────────────────────────
