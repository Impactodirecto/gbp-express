**GBP EXPRESS – CITY SCANNER Y CITY BUILDER\**

**MÓDULO 1 — GEO ENGINE & CITY BUILDER\
FASE 5 — City Builder Manual\
PASO 1 — ZoneBuilderStore\
(Motor de almacenamiento y gestión de zonas manuales)**

**TIPO\**
Creación de un store global para gestionar todas las zonas creadas manualmente dentro del City Builder. Este store actúa como base estructural para los pasos posteriores: creación, edición, renderizado y validación de zonas.

**OBJETIVO DEL PASO 1\**
Establecer el núcleo de datos donde residirán todas las zonas definidas por el usuario.\
El sistema debe permitir añadir nuevas zonas, actualizarlas, eliminarlas y consultarlas.\
Este motor servirá tanto para la construcción manual como para las herramientas avanzadas de edición en pasos posteriores.

**FUNCIONALIDADES INCLUIDAS\**
El store contiene las siguientes capacidades:

addZone\
Registrar una nueva zona con id único, tipo y coordenadas o polígono.

updateZone\
Modificar cualquier propiedad de una zona existente (nombre, puntos, tipo, fecha).

removeZone\
Eliminar una zona concreta del conjunto.

clearZones\
Vaciar todas las zonas creadas manualmente.

Estructura de la zona\
id\
name\
type (point-zone o polygon-zone)\
coords (cuando la zona nace de un punto)\
polygon (cuando ya existe una estructura geográfica definida)\
createdAt

**ARCHIVO CREADO\**
apps/desktop/src/store/zoneBuilderStore.ts

**RESULTADO FINAL DEL PASO 1\**
El sistema ahora dispone de un motor centralizado para almacenar y gestionar zonas manuales.\
A partir de este punto, se habilitan funcionalidades críticas que dependen de este store:

Crear zonas a partir del Inspector\
Dibujar polígonos\
Listar y gestionar zonas existentes\
Renderizar zonas persistentes en el mapa\
Validar coherencia y evitar solapamientos

Este paso constituye la base del City Builder Manual y es necesario para el correcto funcionamiento de todos los pasos siguientes de la Fase 5.
