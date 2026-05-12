**GBP EXPRESS\
CITY SCANNER & ZONE ENGINE**

**MÓDULO DE PRUEBAS**

**OBJETIVO DE LAS PRUEBAS**

Verificar que:

- Los módulos funcionan de forma aislada

- Las integraciones internas no se rompen

- El flujo agente real es viable en campo

- No hay decisiones de diseño que nos exploten después

Nada de tests académicos. **Pruebas operativas**.

**Pruebas de infraestructura base**

**1. Arranque de la app**

Comprobar:

- Arranca sin errores

- No hay imports rotos

- No hay servicios huérfanos

- No hay referencias cruzadas inválidas

Resultado esperado:\
La app carga limpia en desktop y web sin warnings críticos.

**MÓDULO 1 (GEO ENGINE & CITY BUILDER)**

**Qué probar**

- Carga de datasets reales

- Rendimiento con 500 / 2.000 / 10.000 negocios

- Normalización correcta

- No duplicados

- Estabilidad del proceso

Checklist:

- El motor no se cae

- Los resultados son consistentes

- El tiempo de ejecución es aceptable

Este módulo ya lo validaste bastante, aquí solo es **confirmación post-integración**.

**MÓDULO 2 (ZONE MAPS)**

**Pruebas clave**

- Cargar una zona real

- Ver pines

- Cambiar de zona

- Hover / selección

- Sidebar responsivo

- Polígono visible

Prueba crítica:\
Cambiar de zona varias veces seguidas sin recargar la app.

Resultado esperado:

- No quedan pines fantasma

- No se mezclan zonas

- El mapa responde fluido

**MÓDULO 3 (PORTAL WEB AGENTE)**

Aquí está la **prueba de verdad**.

**Flujo real de agente (simulado)**

1.  Login

2.  Ver su zona

3.  Ver lista de negocios

4.  Seleccionar negocio

5.  Añadir nota

6.  Marcar estado

7.  Crear negocio nuevo

8.  Guardarlo como provisional

9.  Exportar a central

Esto hay que hacerlo **como si fueras un agente en la calle**, sin trampas.

Resultado esperado:

- El flujo es natural

- No hay bloqueos

- No hay pasos confusos

- El sistema “se deja usar”

Si aquí algo chirría, se corrige ahora, no después.

**MÓDULO 4 (AGENDA INTELIGENTE)**

**Pruebas mínimas obligatorias**

- Crear citas

- Ver agenda diaria

- Ver pines de cita

- Abrir modal

- Cambiar estado

- Navegar a cita

- Ver distancia

- Probar filtros

Prueba importante:\
Simular un día real con 5–7 citas.

Resultado esperado:\
El agente **no piensa en el sistema**, piensa en su trabajo. El sistema acompaña.

**PRUEBA DE INTEGRACIÓN (sin AgentBOX aún)**

Aunque AgentBOX no exista todavía, probamos:

- Exportaciones

- Logs

- Estados

- Provisional → central (mock)

Objetivo:\
Confirmar que **GBP Express ya está listo para integrarse** sin reescrituras.

**OPERATIVA DE PRUEBAS**

Cada prueba queda documentada por Fases y Módulos con su respectivo documento de resultados.

En cada documento de pruebas se registrará:

-Módulo y arquitectura afectada

-Descripción de la prueba que se realiza

-Cambios realizados

-Resultados finales

-Cambios o integraciones propuestas a realizar
