/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* TestEngineSuite.ts - src/tests/TestEngineSuite.ts */
/* Conjunto de pruebas internas del Módulo 1 */

import { EngineValidator } from "../engine/EngineValidator.ts"
import { EngineCache } from "../engine/EngineCache.ts"

export function runEngineTests({ zones, inventory }) {
  const results = {
    zoneValidation: EngineValidator.validateZones(zones),
    polygonValidation: EngineValidator.validatePolygons(zones),
    inventoryValidation: EngineValidator.validateInventory(inventory),
    cacheState: { ...EngineCache }
  }

  return results
}
