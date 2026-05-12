**GBP EXPRESS**

**MÓDULO 1 — GEO ENGINE & CITY BUILDER**\
**FASE 4 — Arquitectura Modular**\
**MÓDULO VALIDADO: Zone Inspector**

**Objetivo del módulo**

Permitir la inspección manual del mapa mediante interacción directa, capturando coordenadas geográficas precisas (lat/lng) como base para futuras operaciones de análisis, zonificación y asignación de agentes.

**Arquitectura implementada**

**Core**

- **ModuleRegistry**

  - Controla qué módulos están activos.

  - Punto único de activación/desactivación.

- **MapHost**

  - Host central del mapa.

  - Recibe la instancia real del mapa.

  - Orquesta la activación de módulos.

  - Renderiza paneles de módulos sin acoplar lógica.

**Módulo: Zone Inspector**

Estructura aislada y autosuficiente:

modules/

└─ zone-inspector/

├─ ZoneInspector.module.ts → attach / detach

├─ ZoneInspector.store.ts → estado interno

└─ ZoneInspector.panel.tsx → UI del módulo

**Flujo de funcionamiento validado**

1.  **ExplorerView**

    - Inicializa Google Maps.

    - Mantiene la instancia del mapa.

    - Pasa la instancia al MapHost.

2.  **MapHost**

    - Lee ModuleRegistry.

    - Si zoneInspector = true:

      - Ejecuta ZoneInspectorModule.attach(map)

    - Renderiza ZoneInspectorPanel.

3.  **ZoneInspector.module**

    - Activa el store.

    - Configura el mapa en modo inspección:

      - desactiva drag

      - cambia cursor

      - añade listener de click

    - Captura coordenadas y las envía al store.

4.  **ZoneInspector.store**

    - Almacena:

      - estado activo

      - lat

      - lng

5.  **ZoneInspector.panel**

    - Se renderiza solo si el módulo está activo.

    - Muestra lat/lng en tiempo real.

**Prueba ejecutada**

**PRUEBA — Captura manual de coordenadas**

**Acciones realizadas**

- Activación del módulo desde ModuleRegistry.

- Click manual sobre distintos puntos del mapa.

**Resultado obtenido**

- El cursor cambia de “mano” a “crosshair”.

- El mapa deja de arrastrarse.

- Cada click actualiza correctamente:

  - Latitud

  - Longitud

- Los valores se reflejan instantáneamente en el panel.

**Validaciones**

- El módulo se activa y desactiva correctamente.

- No hay efectos colaterales sobre el mapa global.

- La captura es precisa y consistente.

- Arquitectura desacoplada y reutilizable.

**Conclusión**

El **módulo Zone Inspector queda VALIDADO** como módulo funcional, aislado y correctamente integrado en la arquitectura modular de GBP Express.

Este estado se considera **PUNTO DE RESTAURACIÓN ESTABLE** y base para el desarrollo de módulos posteriores.
