**GBP EXPRESS – CITY SCANNER Y ZONE ENGINE\**

**MÓDULO 1 — GEO ENGINE & CITY BUILDER\
FASE 2 — Inventario General de Ciudad\
PASO 2 — CityInventoryView (UI de Inventario de ciudad y Estadísticas)**

**Objetivo del paso:**\
Crear la interfaz donde se visualizará el inventario generado por el BusinessIndexEngine.\
Esta vista permitirá al operador ver:

- Totales de negocios de la ciudad

- Totales por flags (huérfanas, sin teléfono, sin web, sin horario)

- Rating promedio de la ciudad

- Datos listos para tablas o gráficos

- Botón "Actualizar Inventario" que recalcula el inventario usando BusinessIndexEngine

Es el primer panel estadístico del City Scanner.

**FUNCIONES QUE SE IMPLEMENTARÁN EN ESTA UI**

**1. Llamar a BusinessIndexEngine.generarInventario()**

Cuando el usuario entre a la pantalla o pulse un botón “Actualizar Inventario”, la vista obtendrá los datos procesados:

{

idCiudad,

totalNegocios,

totalHuerfanas,

totalSinTelefono,

totalSinWeb,

totalSinHorario,

ratingPromedio

}

**2. Mostrar métricas en tarjetas visuales**

Ejemplo de diseño funcional (simple por ahora):

- Total negocios

- Negocios huérfanos

- Negocios sin teléfono

- Negocios sin web

- Negocios sin horario

- Rating promedio

**3. Mostrar tabla simple (opcional por ahora)**

Una tabla de negocios podrá añadirse en fases posteriores.\
En este paso solo mostramos estadísticas.

**4. Integración con router**

Se añadirá una nueva ruta:

/inventory

Y deberá integrarse igual que hicimos con /city-blocks.

**ARCHIVOS QUE SE CREARÁN/MODIFICARÁN EN EL PASO**

**A) Nuevo archivo principal:**

apps/desktop/src/screens/CityInventoryView.tsx

**B) Modificación mínima de App.tsx:**

Añadir una ruta nueva:

\<Route path="/inventory" element={\<CityInventoryView /\>} /\>

(Te indicaré exactamente dónde colocarlo según tu protocolo.)

**RESULTADO FINAL DEL PASO 2**

Al terminar este paso, GBP Express contará con:

- Un panel estadístico de ciudad totalmente funcional

- Capacidad de analizar en tiempo real el inventario generado

- Base para futuros dashboards, exportaciones y gráficos

- Una pantalla central del proyecto City Scanner
