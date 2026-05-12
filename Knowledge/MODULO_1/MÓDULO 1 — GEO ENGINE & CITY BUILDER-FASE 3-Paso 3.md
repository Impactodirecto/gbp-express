**GBP EXPRESS – CITY SCANNER Y ZONE ENGINE\**

**MÓDULO 1 — GEO ENGINE & CITY BUILDER\
FASE 3 — Segmentación Geográfica y Construcción de Zonas\
PASO 3 — ZoneStatsEngine (Estadísticas por Zona)**

**Tipo de paso:**\
Paso simple (1 archivo)

**Objetivo del PASO 3:**\
Tomar las zonas detalladas generadas por el ZoneBuilder y calcular estadísticas clave que permitan:

- Identificar zonas con mayor concentración de negocios

- Detectar zonas problemáticas (sin teléfono, sin web, huérfanas)

- Analizar rating promedio por zona

- Preparar el terreno para la asignación de agentes

- Ordenar zonas por prioridad de trabajo

Este motor es fundamental para:

- Los dashboards de zonas

- La planificación de rutas

- La asignación estratégica de territorios

**PROCESOS QUE SE IMPLEMENTARÁN EN EL PASO**

**1. Recibir las zonas detalladas del ZoneBuilder**

const zonas = ZoneBuilder.generarZonasDetalladas(idCiudad, gridSize)

Cada zona incluirá su lista de negocios.

**2. Calcular estadísticas por zona**

Para cada zona:

- totalNegocios

- totalHuerfanas

- totalSinTelefono

- totalSinWeb

- totalSinHorario

- ratingPromedio

**3. Devolver un array de zonas enriquecidas**

Nueva interfaz:

export interface ZonaStats {

idZona: string

totalNegocios: number

totalHuerfanas: number

totalSinTelefono: number

totalSinWeb: number

totalSinHorario: number

ratingPromedio: number

}

**4. Preparar información agregada**

En versiones futuras se añadirá:

- Ordenación por prioridad

- Identificación de zonas de alto valor comercial

- Zonas recomendadas para agentes

Por ahora, este paso entrega estadísticas básicas.

**ARCHIVO DEL PASO**

**Nuevo archivo:**\
backend/geo/zone/ZoneStatsEngine.ts

**RESULTADO FINAL DEL PASO 3**

El Zone Engine podrá responder preguntas como:

- ¿Qué zonas tienen más negocios?

- ¿Qué zonas están más descuidadas digitalmente?

- ¿Dónde conviene asignar un agente primero?

- ¿Dónde están las mejores oportunidades comerciales?
