**GBP EXPRESS\
CITY SCANNER & ZONE ENGINE**

**MÓDULO 2 — ZONE MAPS PARA AGENTES**

**FASE 4 — Integración con Portal Web Agentes**

**PASO 1 — Login**

**TIPO\**
Paso funcional de seguridad y acceso.\
Introduce el sistema de autenticación necesario para acceder al Portal Web de Agentes y a las vistas protegidas del sistema.

**OBJETIVO DEL PASO 1\**
Garantizar que únicamente usuarios autenticados puedan acceder al Portal Web de Agentes, estableciendo la base para la gestión de roles, permisos y vistas seguras en pasos posteriores.

Este paso es obligatorio para habilitar cualquier funcionalidad específica de agente o supervisor en entorno web.

**COMPORTAMIENTO DEL LOGIN\**
– El usuario debe autenticarse mediante credenciales válidas\
– El sistema valida la identidad antes de permitir el acceso\
– Una vez autenticado, se inicia una sesión segura\
– El acceso no autenticado queda bloqueado

El login no asigna todavía permisos ni roles específicos; únicamente valida la identidad.

**ALCANCE\**
Este paso se limita a:\
– Autenticación de usuarios\
– Gestión básica de sesión\
– Sin asignación de roles\
– Sin carga de zonas ni datos

**RESULTADO DEL PASO 1\**
El sistema dispone de un mecanismo de login funcional que permite el acceso seguro al Portal Web de Agentes y habilita la aplicación de controles de acceso en los pasos siguientes
