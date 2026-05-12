**GBP EXPRESS – CITY SCANNER Y ZONE ENGINE\**

**MÓDULO 1 — GEO ENGINE & CITY BUILDER\
FASE 4 — Explorador Avanzado\
PASO 3 — ZoneOpportunityEngine & OpportunityView\
(Detección de oportunidades por zona y listado avanzado)**

**Tipo:**\
Paso simple con 2 archivos:

1.  **ZoneOpportunityEngine.ts** → motor de cálculo

2.  **OpportunityView.tsx** → vista UI para mostrar oportunidades

Con esto conseguimos algo clave:\
Tu agente entra a su zona y ve directamente:

- Negocios que **no tienen web**

- Negocios **sin teléfono**

- Negocios **huérfanos**

- Negocios **con rating bajo**

- Negocios sin horario (descuido de ficha)

- Negocios con datos incoherentes

- Negocios de alto potencial por categoría

Esto se convierte en una **lista caliente de oportunidades** listo para vender servicios.

**\
OBJETIVO DEL PASO 3**

Crear un motor analítico que, por cada zona, genere:

**1. Oportunidades básicas (fase inicial)**

- negociosSinWeb

- negociosSinTelefono

- negociosHuerfanos

- negociosRatingBajo (\< 3.5)

- negociosSinHorario

**2. Oportunidades agregadas**

- totalOportunidades

- porcentajeDeNegociosConOportunidad

**3. Exportación estructurada**

El motor devolverá:

{

idZona: "Z-3",

totalNegocios: 21,

oportunidades: {

sinWeb: \[...\],

sinTelefono: \[...\],

huerfanas: \[...\],

ratingBajo: \[...\],

sinHorario: \[...\]

}

}

Y la UI **OpportunityView** mostrará:

- Selector de zona

- Lista agrupada por tipo de oportunidad

- Totales por categoría

- Colores para urgencia

- Un vistazo rápido para agentes

**====================================================\
ARCHIVOS DEL PASO**

**Archivo 1 (motor):**

backend/geo/zone/ZoneOpportunityEngine.ts

**Archivo 2 (pantalla UI):**

apps/desktop/src/screens/OpportunityView.tsx

**Luego:**

Modificación del router para añadir:

/opportunities

**====================================================\
FUNCIONAMIENTO DEL MOTOR (resumen)**

Para cada zona:

1.  Llama a ZoneBuilder.generarZonasDetalladas(...)

2.  Para cada negocio evalúa:

    - n.flags.sinWeb

    - n.flags.sinTelefono

    - n.flags.huerfana

    - n.flags.sinHorario

    - n.rating \< X (rating bajo)

3.  Agrupa negocios según tipo de oportunidad

4.  Devuelve un objeto por zona con todas las oportunidades

**====================================================\
RESULTADO FINAL DEL PASO 3**

Tu agente podrá entrar en una zona y ver:

- Qué negocios están mal posicionados

- Qué negocios necesitan web

- Cuáles están desatendidos

- Cuáles tienen reputación crítica

- Cuáles pueden convertirse en clientes inmediatos

Esto es exactamente lo que necesitan para salir a la calle **cerrando ventas**.
