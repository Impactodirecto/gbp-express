/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* CentralExportService.ts - apps/web/src/services/CentralExportService.ts */
/* Exportación de negocios provisionales hacia el sistema central */

import { ProvisionalBusiness } from "./ProvisionalBusinessService"

export async function exportToCentral(
  businesses: ProvisionalBusiness[]
) {
  if (!businesses.length) return

  const payload = {
    exportedAt: new Date().toISOString(),
    items: businesses
  }

  // Placeholder de envío (endpoint real se integra después)
  console.log("Exportando a central:", payload)
}
