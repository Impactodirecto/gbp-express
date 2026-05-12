/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* ProvisionalValidationService.ts - apps/central/src/services/ProvisionalValidationService.ts */
/* Validación central de negocios provisionales */

import { ProvisionalBusiness } from "@/web/services/ProvisionalBusinessService"

export interface ValidationResult {
  businessId: string
  approved: boolean
  reason?: string
}

export function validateProvisionalBusiness(
  business: ProvisionalBusiness,
  approved: boolean,
  reason?: string
): ValidationResult {
  return {
    businessId: business.id,
    approved,
    reason
  }
}

export function incorporateIntoOfficialBase(business: ProvisionalBusiness) {
  // Inserción en base oficial (placeholder)
  console.log("Incorporado a base oficial:", business)
}
