**GBP EXPRESS – CITY SCANNER Y ZONE ENGINE\**

**GBP Express – City Scanner y Zone Engine v1\
Documento de diseño funcional**

1.  Objetivo general

Construir un módulo dentro de GBP Express que permita:

1.  Analizar una ciudad por bloques de URL de Google Maps.

2.  Contar y clasificar todos los negocios detectados.

3.  Calcular el número óptimo de agentes recomendados para esa ciudad.

4.  Generar zonas comerciales equilibradas para esos agentes, mezclando centro y extrarradio.

5.  Permitir extraer listados de negocios por zona y por filtro (restaurantes, fichas huérfanas, sin web, etc.), listos para Excel.

La base no es el mapa en sí, sino la inteligencia territorial y el inventario de negocios.

2.  Concepto clave: trabajo por bloques de URL

Idea central: no hace falta comerse la ciudad entera de una vez, sino por trozos manejables que tú controlas.

Flujo a nivel alto:

1.  Tú abres Google Maps y trabajas la ciudad a tu manera.

2.  Cuando tengas una vista de zona que te interese (zoom concreto, área concreta), copias la URL.

3.  Pegas esa URL en GBP Express.

4.  La app:\
    a) Lee la URL.\
    b) Extrae el área (bounding box o centro + radio).\
    c) Lanza el motor híbrido (Google Places + scraping) para esa zona.\
    d) Cuenta negocios, los guarda y los etiqueta como “Bloque 1 – Sevilla Centro Norte”, por ejemplo.

5.  Repites el proceso hasta cubrir la ciudad.

6.  La app mantiene un “estado de ciudad” con todos los bloques procesados y un resumen global.

<!-- -->

3.  Estados del sistema por ciudad

Para cada ciudad, el sistema mantiene:

1.  Bloques de análisis\
    – ID del bloque\
    – URL original\
    – Coordenadas de área (bbox)\
    – Número total de negocios\
    – Fecha de análisis\
    – Fuentes usadas (API, scraping, ambas)

2.  Inventario de negocios\
    Para cada negocio:\
    – ID interno\
    – PlaceID o identificador equivalente\
    – Nombre\
    – Dirección\
    – Coordenadas\
    – Teléfono\
    – Web\
    – Horario\
    – Categorías\
    – Datos de reseñas\
    – Flags: huérfana, sin web, sin teléfono, etc.\
    – Bloque de origen

3.  Resumen global de ciudad\
    – Total negocios analizados\
    – Fecha de último análisis\
    – Número de bloques\
    – Categorías dominantes\
    – Negocios por km² aproximados\
    – Negocios por tipo (restaurantes, retail, servicios, etc.)

<!-- -->

4.  Cálculo de agentes recomendados

Sobre ese resumen global, se define una política como:

1.  Parámetro de densidad objetivo por agente\
    Ejemplo: queremos que cada agente tenga alrededor de 1000 negocios potenciales.

2.  Fórmula simple inicial\
    número_agentes_recomendados = redondeo( total_negocios / negocios_por_agente_objetivo )

3.  Ajustes manuales\
    – Podrás forzar un mínimo o máximo de agentes.\
    – Podrás fijar tú directamente: “Quiero 10 agentes” aunque el cálculo recomiende 8.

El módulo debe mostrar algo tipo:

Ciudad: Sevilla\
Total negocios: 27.400\
Negocios por agente objetivo: 1.000\
Agentes recomendados: 27\
Agentes fijados por el usuario: 20\
Resultado: 20 zonas, aprox. 1.370 negocios por zona

5.  Definición del modelo de zonas

Aquí se juntan tus ideas con una propuesta estructurada.

5.1. Separar centro y extrarradio

Paso 1. Detectar el núcleo comercial principal\
– Se calcula una “mancha caliente” de densidad de negocios.\
– Se define un polígono de centro (zona alta densidad).

Paso 2. Dividir el centro en porciones\
– Si has fijado 10 agentes en la ciudad, se divide el centro en 10 porciones.\
– Formato más sencillo de implementar: tipo porciones de tarta o sectores balanceados por densidad, no solo por ángulo.

Paso 3. Dividir el extrarradio en zonas de barrio\
– El resto de la ciudad se trocea en polígonos basados en densidad menor.\
– Se agrupan áreas residenciales para no crear zonas ridículamente pequeñas.

5.2. Asignar centro + extrarradio a cada agente

Regla de negocio:

Cada agente debe tener:\
– Un trozo del centro.\
– Uno o varios sectores de extrarradio que compensen la densidad.

Lógica de reparto:

1.  Se ordenan las porciones del centro por densidad.

2.  Se ordenan los sectores de extrarradio por densidad inversa.

3.  Se empareja fuerte con débil:\
    – El trozo de centro más denso se combina con zonas periféricas más flojas.\
    – El trozo centro menos denso se combina con zonas periféricas algo más cargadas.

Resultado:

Zona A1: Centro porción 1 + Barrios X,Y\
Zona A2: Centro porción 2 + Barrios W,Z\
Zona A3: Centro porción 3 + Barrios L,M,N\
…

Cada zona final tiene un número de negocios aproximado lo más equilibrado posible.

6.  Relación entre zonas y extracción de datos

Muy importante: después de generar las zonas, todo el sistema de extracción se apoya en ellas.

Para cada zona:

1.  Puedes lanzar filtros como:\
    – Negocios de cualquier tipo.\
    – Solo restaurantes.\
    – Solo fichas huérfanas.\
    – Solo negocios sin web.\
    – Solo negocios con mala nota media.\
    – Combinaciones de lo anterior.

2.  El sistema ejecuta contra su inventario de ciudad:\
    – Busca todos los negocios cuyo punto cae dentro del polígono de la zona.\
    – Aplica los filtros.\
    – Genera salida Excel o CSV.

3.  Esto permite cosas como:\
    – Zona A1 – Listado general\
    – Zona A1 – Solo objetivos huérfanos\
    – Zona A1 – Solo top 200 por reseñas\
    – etc.

El mapa, en esta fase, sirve para visualizar y validar, pero el negocio está en la tabla Excel.

7.  Motor híbrido de datos (Google + Scraper)

El motor de “captura por URL” trabajará así a nivel conceptual:

1.  Input: URL de Google Maps

2.  Parser de URL\
    – Extrae centro, zoom y parámetros relevantes.\
    – Determina un área aproximada (bounding box o centro+radio).

3.  Fase 1: Google Places API\
    – Nearby Search o Text Search sobre el área.\
    – Devuelve listado principal de negocios con PlaceID.\
    – Se almacenan datos base.

4.  Fase 2: Scraper (Playwright o similar)\
    – Para cada negocio (o solo los más relevantes según política) se abre la ficha web.\
    – Se extraen datos que la API no da bien: textos, categorías “reales”, info visual, etc.\
    – Se detectan señales de ficha huérfana:\
    · Sin web\
    · Sin reseñas o pocas\
    · Información incompleta\
    · Categoría mal ajustada

5.  El resultado se fusiona en el modelo de negocio interno de GBP Express.

Este motor no depende del mapa de la app, solo de las URL que le alimentas y de la definición de ciudad.

8.  Flujo operativo del usuario

Te lo bajo a cómo lo usarías tú en la realidad.

Fase 1 – Inventario de ciudad

1.  Creas una “Ciudad” en GBP Express: Barcelona.

2.  Empiezas a recorrer la ciudad en Google Maps.

3.  Cada vez que tengas una zona lógica (centro, barrio, polígono que te guste), copias la URL.

4.  En GBP Express, pulsas “Añadir bloque” y pegas la URL.

5.  El sistema analiza ese bloque, cuenta negocios, te muestra el resultado parcial.

6.  Repites hasta que consideras que toda la ciudad está cubierta con bloques lógicos.

7.  Pulsas “Cerrar análisis ciudad”.

8.  El sistema calcula el total de negocios y te da un resumen.

Fase 2 – Cálculo de agentes

1.  Estableces la cifra objetivo de negocios por agente.

2.  El sistema te sugiere un número de agentes.

3.  Confirmas o ajustas el número final.

Fase 3 – Generación de zonas

1.  Pulsas “Generar zonas para X agentes”.

2.  El sistema:\
    – Detecta centro comercial.\
    – Divide el centro en X porciones.\
    – Construye sectores de extrarradio.\
    – Empareja centro+periferia hasta formar X zonas.

3.  Tú ves en el mapa las zonas coloreadas.

4.  Puedes retocar polígonos manualmente si quieres (fase posterior).

Fase 4 – Extracción y trabajo comercial

1.  Seleccionas una zona (por ejemplo A3).

2.  Lanzas un filtro:\
    – “Solo negocios sin web + huérfanas”

3.  Exportas Excel para ese agente.

4.  Esa tabla se convierte en su cartera comercial de arranque.

<!-- -->

9.  Tu propuesta y mi opinión

Tu idea de:

1.  Contar primero toda la ciudad por bloques de URL.

2.  Saber cuántos negocios hay.

3.  A partir de ahí decidir cuántos agentes deben operar.

4.  Y solo entonces generar zonas optimizadas.

Me parece el enfoque correcto y profesional.\
No empezar por las zonas, sino por el inventario real.

Mi ajuste propuesto:

1.  Estandarizar el modelo de “bloque” para que siempre guardemos: área, densidad, tipo de zona y estado.

2.  Hacer que el cálculo de agentes no sea rígido, sino sugerido, con ajustes manuales.

3.  Construir el Zone Engine para que siempre tenga en cuenta esta regla de oro:\
    cada agente debe tener combinación de centro caliente + periferia fría, y un volumen razonable de negocios.

<!-- -->

10. Próximo paso

Si estás de acuerdo con esta estructura de documento, el siguiente paso lógico es:

1.  Definir los campos exactos del modelo de datos:\
    – Ciudad\
    – Bloque\
    – Negocio\
    – Zona\
    – Agente

2.  Enumerar las pantallas de la app que harán falta para este módulo:\
    – Gestor de ciudades\
    – Gestor de bloques (URL → bloque)\
    – Resumen de ciudad\
    – Configuración de agentes\
    – Generador de zonas\
    – Visor de zonas + exportación
