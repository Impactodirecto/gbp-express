**GBP EXPRESS**

**DIRECTIVAS DEL SISTEMA**

**DOCUMENTO MAESTRO\
DIRECTIVA DE NOMENCLATURAS Y ESTRUCTURA DE ARCHIVOS TERRITORIALES**

**TIPO\**
Documento maestro de referencia estructural.\
Define las reglas oficiales de nomenclatura, organización y almacenamiento de datos territoriales dentro del sistema GBP Express.\
Este documento no genera vistas ni interfaces, pero gobierna el comportamiento del código, la persistencia de datos y la interoperabilidad entre módulos.

**OBJETIVO DEL DOCUMENTO\**
Establecer un sistema único, determinista y escalable de identificación y organización de datos para países, ciudades, distritos, zonas, agentes y negocios, permitiendo:

– Captura masiva ordenada\
– Asignación automática de códigos internos\
– Distribución territorial por zonas\
– Operación segura por agentes\
– Integración futura con AgentBOX y módulos comerciales

El documento actúa como contrato lógico entre documentación, código y datos.

**JERARQUÍA TERRITORIAL OFICIAL DEL SISTEMA**

El sistema GBP Express opera siempre bajo la siguiente jerarquía fija:

País\
Ciudad\
Distrito / Barrio\
Zona de agente\
Negocio

Ningún módulo puede alterar esta jerarquía.

**CLAVES TERRITORIALES BASE**

PAÍS\
Se utiliza el código ISO 3166-1 alpha-2.

Ejemplos:\
CO — Colombia\
ES — España\
MX — México

Este prefijo es obligatorio en todos los códigos y rutas.

**CIUDAD\**
Cada ciudad recibe una clave fija de tres letras, definida manualmente en este documento.

Ejemplos:\
Medellín — MED\
Bogotá — BOG\
Cali — CAL

La clave de ciudad no se calcula automáticamente y no cambia en el tiempo.

**DISTRITO / BARRIO\**
Cada distrito recibe una clave fija de tres letras, definida manualmente.

Ejemplos Medellín:\
Laureles — LAU\
El Poblado — POB\
Belén — BEL

**FORMATO OFICIAL DE CÓDIGO INTERNO DE NEGOCIO**

El código interno del negocio es la identidad territorial única del negocio dentro del sistema.

Formato oficial:

PAIS-CIUDAD-DISTRITO-calle-numero-sufijo

Ejemplo real:\
CO-MED-LAU-cra76-34-38-smoda

**REGLAS DE CONSTRUCCIÓN**

– Todo en minúsculas\
– Sin tildes ni caracteres especiales\
– Separadores mediante guiones\
– Calle y número obtenidos de la dirección normalizada\
– El sufijo se obtiene del nombre del negocio normalizado\
– Si el nombre no es fiable o es genérico, se usa la categoría

**REGLAS DE COLISIÓN**

Si dos negocios generan el mismo código base, se añade un sufijo incremental:

CO-MED-LAU-cra76-34-38-bar\
CO-MED-LAU-cra76-34-38-bar-2

El código interno se genera una sola vez durante la captura y no se recalcula posteriormente.

**FORMATO DE CÓDIGO DE ZONA DE AGENTE**

El código de zona identifica una unidad territorial operativa.

Formato:

PAIS-CIUDAD-agent-XXX

Ejemplos:\
CO-MED-agent-001\
CO-BOG-agent-036

Las zonas pueden modificarse, reasignarse o eliminarse sin afectar a los códigos internos de negocio.

**IDENTIDAD DEL AGENTE**

IDENTIDAD ADMINISTRATIVA\
Cada agente dispone de un identificador único global e inmutable.

Formato:\
ID-00073\
ID-01729

Este identificador se utiliza para fichas, QR, tarjetas, contabilidad y trazabilidad histórica.

**IDENTIDAD OPERATIVA\**
El agente se vincula operativamente a una zona mediante el código de zona.

Ejemplo:\
Agente: Manuel Hernán Juárez\
ID administrativo: ID-00273\
Zona asignada: CO-BOG-agent-036

**ESTRUCTURA OFICIAL DE CARPETAS Y ARCHIVOS**

**CAPA DE NEGOCIOS (DATASET BASE)**

Negocios/{PAIS}/{CIUDAD}/{DISTRITO}/

Los negocios se almacenan en archivos por bloques de captura para evitar macroarchivos.

Ejemplo:\
Negocios/CO/MED/LAU/block_0001.json\
Negocios/CO/MED/LAU/block_0002.json

Cada negocio incluye su código interno, datos normalizados y metadatos de captura.

**CAPA DE ÍNDICES**

Indices/{PAIS}/{CIUDAD}/{DISTRITO}/

Ejemplos:\
index.json\
summary.json

Estos archivos contienen referencias, conteos y resúmenes, no datos completos.

**CAPA DE ZONAS**

Zonas/{PAIS}/{CIUDAD}/

Ejemplos:\
zone_CO_MED_001.json\
zone_CO_BOG_036.json

Cada archivo de zona contiene únicamente referencias a negocios y datos operativos de la zona.

**RELACIÓN CON MÓDULOS DEL SISTEMA**

– Módulo GEO: genera y almacena negocios con código interno\
– Módulo Zonas: construye zonas a partir de referencias\
– Módulo Mapas: visualiza zonas y negocios\
– AgentBOX: opera sobre zonas, citas y estados sin modificar el dataset base

**RESULTADO DEL DOCUMENTO**

Queda definido un sistema único y coherente de nomenclaturas y estructura de archivos que permite escalar GBP Express a múltiples países, ciudades y agentes sin duplicación de datos ni pérdida de trazabilidad.

Este documento se considera referencia obligatoria para cualquier desarrollo posterior.
