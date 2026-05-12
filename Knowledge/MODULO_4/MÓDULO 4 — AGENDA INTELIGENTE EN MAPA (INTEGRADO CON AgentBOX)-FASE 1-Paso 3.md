**GBP EXPRESS\
CITY SCANNER & ZONE ENGINE**

**MÓDULO 4 — AGENDA INTELIGENTE EN MAPA (INTEGRADO CON AgentBOX)**

**FASE 1 — Infraestructura de Citas**

**PASO 3 — Enlace con entidades de negocio**

**TIPO\**
Paso estructural de vinculación operativa.\
Establece la relación directa entre las citas y las entidades de negocio del sistema.

**OBJETIVO DEL PASO 3\**
Garantizar que cada cita esté correctamente vinculada a un negocio existente, permitiendo acceder desde la agenda y el mapa a la información del negocio, su ubicación y su estado operativo.

Este enlace es imprescindible para:\
– Mostrar citas sobre el mapa\
– Calcular rutas y distancias\
– Sincronizar estados con AgentBOX\
– Registrar resultados post-visita

**COMPORTAMIENTO DEL ENLACE\**
– Cada cita referencia un negocio mediante su identificador único\
– El sistema obtiene ubicación y datos del negocio desde la entidad asociada\
– Las modificaciones del negocio no alteran la cita ya creada\
– Las citas heredan contexto geográfico y operativo del negocio

**ALCANCE\**
Este paso se limita a:\
– Relación cita ↔ negocio\
– Resolución de datos geográficos\
– Acceso contextual desde agenda y mapa

No incluye:\
– Creación de citas\
– Edición de negocios\
– Visualización gráfica

**RESULTADO DEL PASO 3\**
El sistema dispone de una relación sólida entre citas y negocios, cerrando la **FASE 1 — Infraestructura de Citas** y preparando el módulo para su uso visual y operativo.
