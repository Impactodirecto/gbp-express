**GBP EXPRESS\
CITY SCANNER & ZONE ENGINE**

**MÓDULO 4 — AGENDA INTELIGENTE EN MAPA (INTEGRADO CON AgentBOX)**

**FASE 1 — Infraestructura de Citas**

**PASO 1 — Modelo Appointment**

**TIPO\**
Paso estructural de base de datos lógica.\
Define el modelo de cita que servirá como núcleo de toda la agenda inteligente en mapa y su sincronización con AgentBOX.

**OBJETIVO DEL PASO 1\**
Establecer una estructura de datos clara, extensible y coherente para representar una **cita de agente**, permitiendo su uso en mapa, agenda, navegación, sincronización con CRM y trazabilidad posterior.

Este modelo será reutilizado por todas las fases del módulo.

**ENTIDAD APPOINTMENT\**
Una cita representa un compromiso operativo del agente con un negocio en una fecha y hora concretas, asociado a una ubicación geográfica y a un estado de ejecución.

**DATOS QUE DEFINE EL MODELO\**
Identificación:\
– ID único de cita\
– ID de agente\
– ID de negocio\
– ID de zona

**Temporalidad:\**
– Fecha de la cita\
– Hora de inicio\
– Hora de fin (opcional)

**Ubicación:\**
– Latitud\
– Longitud\
– Dirección textual

**Estado:\**
– Programada\
– En ruta\
– Completada\
– Cancelada\
– Reprogramada

**Integración:\**
– ID externo AgentBOX (si existe)\
– Origen de la cita (manual / AgentBOX)

**Metadatos:\**
– Notas previas\
– Notas post-visita\
– Fecha de creación\
– Última actualización

**ALCANCE\**
Este paso se limita a:\
– Definición del modelo de datos\
– Uso interno del sistema\
– Preparación para API y UI

No incluye:\
– Interfaz gráfica\
– Navegación\
– Automatizaciones

**RESULTADO DEL PASO 1\**
El sistema dispone de un modelo de cita unificado y preparado para soportar agenda, mapa, navegación y sincronización con AgentBOX.
