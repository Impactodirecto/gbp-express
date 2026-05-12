**GBP EXPRESS**

**CITY SCANNER Y ZONE ENGINE\**

**MÓDULO 1 — GEO ENGINE & CITY BUILDER\
FASE 1 — Captura por URL\
PASO 1.4 — CityBlocksView (UI de gestión de bloques)**

**Objetivo del paso:**\
Crear la interfaz desde la cual el operador/admin podrá:

- Añadir una URL de Google Maps

- Crear bloques basados en ella (mediante UrlParser)

- Listar todos los bloques existentes

- Ver su estado (pendiente, procesando, completo)

- Procesar un bloque individual

- Procesar todos los bloques pendientes

- Visualizar totales básicos del progreso de ciudad

Es la primera pantalla dentro del flujo real del sistema.\
Desde aquí se controla la fase completa de captura.

**PROCESOS QUE SE IMPLEMENTARÁN EN ESTE PASO**

**1. Formulario para pegar la URL**

Usuario pega una URL → pulsar “Agregar bloque” →

- UrlParser.parse()

- Se genera un Bloque en BloqueStore

- Se actualiza la lista

**2. Listado dinámico de bloques**

Se mostrará una tabla o lista vertical con:

- ID Bloque

- URL original

- Estado

- Total de negocios capturados

- Botón “Procesar”

- Indicador visual del estado (color)

**3. Botón “Procesar todos”**

Ejecuta secuencialmente:

await BloqueProcessor.processBloque(idBloque)

para cada bloque pendiente.

**4. Indicador global de progreso**

Muestra:

- Bloques totales

- Procesados

- Porcentaje

- Total de negocios capturados (sumando todos los bloques)

**5. Arquitectura**

Esta UI irá en:

apps/desktop/src/screens/CityBlocksView.tsx

**Tipo: nuevo archivo.**

Se integrará como nueva pantalla en la app, igual que Panel o Explorer.

**ARCHIVOS QUE SE CREARÁN EN ESTE PASO**

1.  CityBlocksView.tsx\
    Ubicación: apps/desktop/src/screens/CityBlocksView.tsx\
    Tipo: nuevo archivo

2.  Modificación mínima en router para añadir la nueva ruta.\
    Te la daré cuando toque, en un archivo ya existente.\
    (Sustitución parcial indicando exactamente dónde.)

**RESULTADO FINAL DEL PASO 1.4**

Después de este paso:

- Tendrás un panel de control real para gestionar todo el módulo GEO.

- Podrás añadir bloques desde URLs con un clic.

- Podrás ver bloque por bloque qué ha pasado.

- Podrás procesar la ciudad completa sin tocar código.

- Tendrá un aspecto profesional y limpio, listo para usarse.
