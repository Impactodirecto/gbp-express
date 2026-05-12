**SEGURIDAD Y PROTECCIÓN DE DATOS**

**Directiva General de Seguridad y Control de Accesos**

Este documento define **reglas internas**, no públicas.

**Qué debe determinar (mínimo)**

**Niveles de acceso**

Por ejemplo:

- Público

- Agente

- Supervisor

- Administrador

- Sistema / IA

**Qué requiere autenticación reforzada**

Ejemplos claros:

- Acceso al Portal de Agentes → login + 2FA

- Acceso a AgentBOX (agenda, clientes) → login + 2FA

- Acceso a datos de clientes y facturación → 2FA obligatorio

- Acceso a configuración global → 2FA + rol administrador

**Tipos de autenticación**

Definidos en documento:

- contraseña robusta

- 2FA (app, SMS o email)

- sesiones con expiración

- bloqueo por intentos fallidos

**Qué NO se permite**

Ejemplos:

- compartir cuentas

- acceso cruzado entre zonas

- agentes viendo datos de otros agentes

Este documento **no va al usuario final**. Es operativo y técnico.

**2. Protección de datos: debe ser otro documento maestro**

Aquí hay que separar **dos cosas distintas**:

1.  Documento interno de protocolos

2.  Documento público legal

Nunca deben mezclarse.

**Documento 2**

**Directiva General de Protección de Datos y Privacidad (Interno)**

Este documento define **cómo se gestionan los datos dentro del sistema**.

Debe dejar negro sobre blanco:

**Qué datos existen**

Por registro:

- agentes

- negocios

- clientes

- usuarios web

- logs

- cookies

**Nivel de protección por tipo de dato**

Ejemplo:

- datos personales de agentes → alto

- datos de clientes → alto

- datos de negocio público → bajo

- datos analíticos anonimizados → bajo

**Quién puede acceder a qué**

Ejemplo:

- agente → solo su zona

- supervisor → zonas asignadas

- admin → todo

- sistema automático → solo lo necesario

**Uso de los datos**

- fines operativos

- fines comerciales

- fines estadísticos

- prohibiciones explícitas

**Retención de datos**

Ejemplo:

- agente dado de baja → datos X se conservan 5 años

- cliente dado de baja → datos fiscales según ley

- logs → X meses

- cookies → X tiempo

**Eliminación y anonimización**

- cuándo se borran

- cuándo se anonimizan

- quién autoriza

Este documento es **clave** para cumplir RGPD, LOPDGDD y equivalentes LATAM.

**3. Documento público obligatorio**

Este es el que **sí ve el usuario**.

**Documento 3**

**Política de Privacidad y Protección de Datos**

Contenido típico pero bien hecho:

- quién es el responsable del tratamiento

- qué datos se recogen

- para qué se usan

- base legal

- derechos del usuario

- cómo ejercerlos

- tiempo de conservación

- contacto

Debe alinearse exactamente con la directiva interna.\
No puede decir una cosa y hacer otra.

**Documento 4**

**Política de Cookies**

Separado, claro:

- qué cookies se usan

- cuáles son técnicas

- cuáles analíticas

- cuáles de terceros

- cómo aceptar/rechazar

**4. Cómo afecta esto al roadmap (importante)**

No implica rehacer módulos, pero **sí hay que reflejarlo**.

**Ajustes necesarios en el roadmap**

**A nivel transversal**

Añadir una sección tipo:

**Directivas Generales del Sistema**\
(no es un módulo funcional)

Incluye:

- Directiva de Nomenclaturas y Registros

- Directiva de Seguridad

- Directiva de Protección de Datos

Estas directivas gobiernan **todos los módulos**.

**A nivel de módulos**

- Módulo 2 (Mapas):\
  solo lectura, acceso controlado por zona

- Módulo 3 (Portal Agentes):\
  login + control de sesión + permisos

- Módulo 4 (AgentBOX):\
  login + 2FA + acceso a datos sensibles

Nada contradictorio, solo **formalizado**.

**5. Conclusión clara**

Lo que estás planteando es exactamente el **nivel correcto** para:

- escalar internacionalmente

- trabajar con agentes reales

- manejar clientes

- evitar problemas legales

- profesionalizar la plataforma

No es “añadir complejidad”.\
Es **evitar problemas futuros**.

**Siguiente paso lógico (te propongo orden)**

1.  Documento maestro de Nomenclaturas y Registros

2.  Documento maestro de Seguridad y Accesos

3.  Documento maestro de Protección de Datos (interno)

4.  Documento público de Privacidad y Cookies
