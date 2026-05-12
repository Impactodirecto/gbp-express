**GBP EXPRESS\
CITY SCANNER & ZONE ENGINE**

**MÓDULO 2 — ZONE MAPS PARA AGENTES**

**FASE 4 — Integración con Portal Web Agentes**

**PASO 2 — Control de roles**

**TIPO\**
Paso funcional de control de acceso.\
Introduce la gestión de roles de usuario para limitar y organizar el acceso a las distintas vistas y funcionalidades del sistema.

**OBJETIVO DEL PASO 2\**
Definir y aplicar un sistema de roles que permita diferenciar claramente entre perfiles de agente, supervisor y administrador, asegurando que cada usuario accede únicamente a las funcionalidades que le corresponden.

Este paso establece la base del control de permisos del Portal Web de Agentes.

**ROLES DEFINIDOS\**
El sistema contempla, como mínimo, los siguientes roles:\
– Agente\
– Supervisor\
– Administrador

Cada rol determina el acceso a vistas, capas y funcionalidades específicas del sistema.

**COMPORTAMIENTO DEL CONTROL DE ROLES\**
– El rol del usuario se asigna tras el login\
– El sistema valida el rol antes de permitir el acceso a una vista\
– Las vistas no autorizadas quedan bloqueadas\
– El control se aplica tanto a nivel de interfaz como de lógica

**ALCANCE\**
Este paso se limita a:\
– Definición de roles\
– Validación de permisos\
– Control de acceso a vistas

No introduce:\
– Gestión de usuarios\
– Edición de roles\
– Persistencia avanzada

**RESULTADO DEL PASO 2\**
El sistema aplica correctamente restricciones de acceso según el rol del usuario, garantizando una navegación segura y ordenada en el Portal Web de Agentes.
