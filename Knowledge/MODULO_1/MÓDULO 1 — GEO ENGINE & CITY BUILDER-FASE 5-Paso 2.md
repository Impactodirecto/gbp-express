GBP EXPRESS – CITY SCANNER Y CITY BUILDER\
------------------------------------------

MÓDULO 1 — GEO ENGINE & CITY BUILDER\
FASE 5 — City Builder Manual\
PASO 2 — ZoneBuilderPanel
-------------------------------------

**TIPO\**
Creación de un componente UI responsable de gestionar la interacción del usuario con todas las zonas manuales creadas en el sistema.

**OBJETIVO DEL PASO 2\**
Proporcionar una interfaz operativa que permita visualizar, renombrar y gestionar las zonas que residen en el ZoneBuilderStore.\
Este panel constituye el punto de acceso central para la edición manual de zonas y sirve como soporte para pasos posteriores del City Builder Manual.

**FUNCIONALIDAD GENERAL DEL COMPONENTE\**
El panel cumple estas funciones:

**Visualización inmediata de todas las zonas creadas\**
Muestra nombre, identificación interna, tipo de zona y fecha de creación.

**Gestión básica de zonas\**
Permite renombrar y eliminar zonas existentes, conectando directamente con los métodos del store.

**Botón de acciones futuras\**
Incluye la reserva de espacio o botones para funciones avanzadas:\
• Crear zona desde punto seleccionado\
• Editar polígono (se implementará en el Paso 4)\
• Visualizar zona en el mapa (Paso 5)

**Integración con ZoneBuilderStore\**
Lee la lista de zonas desde el store mediante suscriptores reactivos.\
Actualiza las zonas usando los métodos addZone, updateZone y removeZone.\
Se comporta como una vista coherente y sincronizada del estado interno de zonas manuales.

**UBICACIÓN DEL ARCHIVO\**
src/components/ZoneBuilderPanel.tsx

**CONEXIONES CON EL SISTEMA\**
ZoneBuilderStore\
El panel es la representación visual del estado almacenado en el store.

**Inspector y herramientas de mapa\**
Aunque todavía no se hace el vínculo directo, será integrado en el Paso 3 cuando se añada la función “Crear zona desde punto seleccionado”.

**Futuro Editor de Polígonos\**
El panel será utilizado para elegir qué zona editar, de forma que el Editor pueda operar sobre ella con precisión.

**RESULTADO FINAL DEL PASO 2\**
El sistema dispone ahora de un panel centralizado que permite al usuario gestionar todas sus zonas manuales de forma inmediata.\
Es un punto de acceso fundamental para la edición, validación y manipulación de zonas, y representa la pieza visual necesaria para continuar con:

**Paso 3:** Creación de zona a partir del punto seleccionado en el mapa\
**Paso 4:** Editor de polígonos\
**Paso 5:** Render en mapa de zonas creadas\
**Paso 6:** Reglas de validación internas
