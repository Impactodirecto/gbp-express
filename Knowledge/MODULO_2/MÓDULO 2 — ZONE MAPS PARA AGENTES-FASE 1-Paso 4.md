**GBP EXPRESS**

**CITY SCANNER Y CITY ENGINE**

**MÓDULO 2 — ZONE MAPS PARA AGENTES\**

**FASE 1 — Visualización Profesional\**

**PASO 4 — Ficha técnica responsiva del negocio**

**TIPO\**
Paso funcional de visualización informativa.\
Introduce la visualización estructurada de la información del negocio seleccionado desde el mapa, sin permitir edición ni acciones comerciales.

**OBJETIVO DEL PASO 4\**
Permitir al agente consultar la información técnica completa de un negocio desde el mapa de su zona, manteniendo en todo momento el contexto cartográfico y sin abandonar la vista de planificación.

Este paso proporciona una capa de información detallada previa al trabajo de campo y a los módulos de captación.

**COMPORTAMIENTO GENERAL\**
La ficha técnica del negocio se abre como resultado de la **interacción secundaria** definida en el PASO 3.

– La apertura de la ficha es intencional y no automática\
– El mapa permanece visible y operativo\
– La ficha se muestra en una capa visual superpuesta o panel dedicado\
– Al seleccionar otro negocio, la ficha se actualiza\
– La ficha puede cerrarse sin perder el contexto del mapa

**CONTENIDO DE LA FICHA TÉCNICA\**
La ficha técnica muestra información de solo lectura, estructurada y clara.

Contenido mínimo obligatorio:\
– Nombre del negocio\
– Código interno del negocio\
– Dirección completa\
– Categoría principal\
– Estado de la ficha GBP\
– Teléfono (si existe)\
– Web (si existe)

Contenido opcional si está disponible:\
– Horario\
– Observaciones técnicas\
– Flags internos del sistema

No se incluyen en este paso:\
– Edición de datos\
– Creación de citas\
– Estados comerciales\
– Notas de agente\
– Acciones de captación

Estas funcionalidades pertenecen a módulos posteriores.

**ALCANCE DEL PASO\**
Este paso se limita a:\
– Mostrar información ya existente\
– Sincronizar la selección del mapa con la ficha\
– Facilitar la consulta rápida y precisa

No modifica datos persistentes ni genera nuevos registros.

**VALOR OPERATIVO\**
La ficha técnica permite al agente:\
– Confirmar la identidad del negocio\
– Evaluar rápidamente su potencial\
– Preparar visitas con información fiable\
– Evitar errores de selección en campo

Este paso refuerza la utilidad del mapa como herramienta de planificación.

**GBP EXPRESS – ZONE MAPS PARA AGENTES**

**SUBPASO 4.1 — Estado compartido del negocio seleccionado**

**TIPO\**
Subpaso técnico de estado global.\
Introduce un store centralizado para gestionar el negocio activo y el estado de apertura de la ficha técnica, sin lógica comercial ni persistencia.

**OBJETIVO DEL SUBPASO 4.1\**
Disponer de un estado único y compartido que permita:\
– Fijar el negocio seleccionado desde el mapa\
– Abrir y cerrar la ficha técnica\
– Sincronizar la selección entre mapa y vista de ficha

Este subpaso es la base necesaria para renderizar la ficha técnica de forma responsiva en el PASO 4.

**ALCANCE\**
– Solo gestiona selección y visibilidad\
– No modifica datos del negocio\
– No introduce edición ni acciones

**RESULTADO\**
El sistema dispone de un store simple y reutilizable para controlar el negocio activo y la visibilidad de su ficha técnica.

**SUBPASO 4.2 — Componente de ficha técnica del negocio**

**TIPO\**
Subpaso técnico de interfaz.\
Introduce el componente visual encargado de mostrar la ficha técnica del negocio seleccionado, con comportamiento responsivo según dispositivo.

**OBJETIVO DEL SUBPASO 4.2\**
Crear un componente único que renderice la ficha técnica del negocio activo y adapte su disposición automáticamente al contexto del dispositivo:

– En ordenador de escritorio y tablet: panel lateral izquierdo\
– En dispositivos móviles: popup superpuesto ocupando la mitad superior de la pantalla

El componente es exclusivamente informativo y no permite edición ni acciones de captación.

**ALCANCE\**
– Renderiza datos ya existentes del negocio\
– Lee el estado global del negocio seleccionado\
– Gestiona su propia visibilidad\
– No modifica datos\
– No introduce lógica comercial

**RESULTADO\**
El sistema dispone de un componente de ficha técnica reutilizable y responsivo, listo para ser conectado al mapa en el subpaso siguiente.

**SUBPASO 4.3 — Conexión mapa → ficha técnica**

**TIPO\**
Subpaso funcional de integración.\
Establece la conexión entre la interacción del agente sobre el mapa y la apertura de la ficha técnica del negocio seleccionado.

**OBJETIVO DEL SUBPASO 4.3\**
Permitir que la selección consciente de un negocio en el mapa desencadene la apertura de su ficha técnica, utilizando el estado compartido definido en el SUBPASO 4.1.

Este subpaso garantiza que la ficha técnica solo se abre como resultado de una acción intencionada del agente, evitando aperturas accidentales y manteniendo un flujo de trabajo claro.

**COMPORTAMIENTO DE LA INTERACCIÓN\**
La apertura de la ficha técnica se produce mediante una **interacción secundaria** sobre el pin del negocio.

Flujo de interacción:\
– Primera interacción sobre el pin: selección visual del negocio\
– Segunda interacción sobre el mismo pin: apertura de la ficha técnica

La apertura de la ficha:\
– No cambia la vista del mapa\
– Mantiene el contexto cartográfico\
– No modifica datos del negocio

La selección visual y la apertura de la ficha son acciones diferenciadas y consecutivas.

**SINCRONIZACIÓN DE ESTADOS\**
Cuando se produce la interacción secundaria:\
– El negocio seleccionado se registra en el estado global\
– El estado de visibilidad de la ficha técnica se activa\
– La ficha técnica se renderiza automáticamente en la vista principal

El cierre de la ficha no altera la selección del pin en el mapa.

**ALCANCE\**
Este subpaso se limita a:\
– Conectar la interacción del mapa con el estado compartido\
– Activar la visualización de la ficha técnica

No introduce:\
– Edición de datos\
– Acciones comerciales\
– Persistencia de cambios

**RESULTADO DEL SUBPASO 4.3\**
El sistema dispone de un mecanismo claro y controlado para abrir la ficha técnica del negocio seleccionado desde el mapa, asegurando coherencia entre interacción, estado y visualización.

Con este subpaso queda completada la integración funcional del PASO 4.

**SUBPASO 4.4 — Renderizado de la ficha técnica en la vista principal**

**TIPO\**
Subpaso técnico de integración visual.\
Introduce el renderizado efectivo de la ficha técnica del negocio dentro de la vista principal del mapa.

**OBJETIVO DEL SUBPASO 4.4\**
Garantizar que la ficha técnica del negocio se visualiza correctamente en la interfaz principal cuando el estado global indica que existe un negocio activo, manteniendo el mapa como elemento central de trabajo.

Este subpaso completa el ciclo de visualización iniciado en los subpasos anteriores del PASO 4.

**COMPORTAMIENTO DE RENDERIZADO\**
La ficha técnica se renderiza de forma condicional en la vista principal del mapa.

Criterios de renderizado:\
– La ficha solo se muestra cuando existe un negocio seleccionado\
– La visibilidad depende del estado compartido del sistema\
– La ficha puede abrirse y cerrarse sin recargar la vista\
– El mapa permanece visible y operativo en todo momento

El comportamiento visual se adapta automáticamente al tipo de dispositivo:\
– En escritorio y tablet, la ficha se muestra como panel lateral\
– En móvil, la ficha se muestra como popup superpuesto

**INTEGRACIÓN EN LA VISTA\**
La ficha técnica se integra como componente independiente dentro de la vista principal del mapa, sin interferir con otros elementos de la interfaz ni alterar la lógica de navegación existente.

No se introducen dependencias adicionales ni cambios estructurales en la jerarquía de vistas.

**ALCANCE\**
Este subpaso se limita a:\
– Inyectar el componente de ficha técnica en la vista principal\
– Controlar su renderizado mediante estado compartido

No introduce:\
– Lógica de selección\
– Gestión de estados del negocio\
– Acciones de usuario adicionales

**RESULTADO DEL SUBPASO 4.4\**
La ficha técnica del negocio se muestra de forma coherente, estable y responsiva dentro de la vista principal del mapa, completando la implementación del PASO 4 según lo definido en el roadmap.

Con este subpaso queda cerrada la capa de visualización informativa del negocio en el Módulo 2.

**RESULTADO DEL PASO 4\**
El sistema dispone de una ficha técnica funcional responsiva, accesible desde el mapa, que muestra información completa del negocio seleccionado mostrando una ventana que se sitúa a la izquierda del mapa en tablets y ordenadores y en la parte superior de la pantalla en los dispositivos móviles.

Con este paso se completa la visualización individual del negocio dentro del Módulo 2.
