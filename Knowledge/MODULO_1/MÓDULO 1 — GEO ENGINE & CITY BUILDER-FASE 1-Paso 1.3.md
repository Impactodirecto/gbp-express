**GBP EXPRESS – CITY SCANNER Y ZONE ENGINE\**

**MÓDULO 1 — GEO ENGINE & CITY BUILDER\
FASE 1 — Captura por URL\
PASO 1.3 — BloqueProcessor (Text Search → Details)**

**Objetivo del paso:**\
Crear el motor que procesa realmente un bloque:

- Recibe las coordenadas del parser

- Llama a la API de Google Places

- Obtiene negocios cercanos

- Consulta detalles de cada negocio

- Normaliza datos

- Los guarda en NegocioStore

- Actualiza el estado del bloque en BloqueStore

Es el corazón de la captación masiva.

**PROCESOS QUE SE VAN A IMPLEMENTAR EN ESTE PASO**

**1. Función principal: processBloque(idBloque)**

Debe:

1.  Obtener el bloque desde BloqueStore.

2.  Cambiar estado a "procesando".

3.  Usar el bounding box o coordenadas para hacer una búsqueda:\
    **Places Text Search** o **Nearby Search**.

4.  Recibir la lista de negocios candidatos.

5.  Para cada negocio:

    - Llamar a **Place Details** con su place_id

    - Obtener teléfono, web, horario, rating, etc.

6.  Crear objeto Negocio normalizado

7.  Guardarlo en NegocioStore

8.  Actualizar totalNegocios del bloque

9.  Marcar el bloque como "completo"

**2. Preparación de Flags del Negocio**

A partir de las propiedades obtenidas se evalúa:

- huerfana: si no tiene owner / no reclamada (Google Places lo indica)

- sinTelefono: si no tiene phone

- sinWeb: si no tiene website

- sinHorario: si no tiene opening_hours

Estos flags serán clave para el Portal de Agentes y para la segmentación.

**3. Control de errores por bloque**

Si falla la API, debe marcarse:

- El bloque no se pierde

- El estado puede volver a "pendiente" o "error" según se decida

Para esta versión inicial lo dejamos simple:\
Error → se lanza excepción → el agente o admin puede reprocesarlo.

**4. Configuración de API KEY de Google**

Debe leerse desde:

process.env.GOOGLE_MAPS_API_KEY

Si no existe, lanzar error controlado.

**ARCHIVO QUE SE CREARÁ EN ESTE PASO**

**Archivo principal:**\
BloqueProcessor.ts\
Ruta: backend/geo/BloqueProcessor.ts\
Tipo: **nuevo archivo**

Este archivo no se mezcla con UI ni con stores, es motor puro.

**RESULTADO FINAL DEL PASO 1.3**

Al finalizar:

- El sistema será capaz de recibir una URL

- Convertirla en coordenadas + bounding box

- Crear un bloque

- **Procesarlo realmente contra Google Maps**

- Extraer negocios reales

- Guardarlos en almacenamiento local

- Marcar el bloque como terminado

Con este paso terminado, el motor GEO ya existe y funciona.
