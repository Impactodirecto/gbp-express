/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* BusinessVisualModel.ts - src/map/visual/BusinessVisualModel.ts */
/* Modelo visual para determinar colores y flags de negocios en el mapa */

import { BusinessStatus } from "../../types/ZoneViewTypes"

export interface BusinessVisualStyle {
  color: string
  borderColor?: string
  flag?: string
}

export class BusinessVisualModel {
  static getStyle(status: BusinessStatus): BusinessVisualStyle {
    switch (status) {
      case "critica":
        return { color: "#d32f2f", borderColor: "#8a0000", flag: "!" }

      case "huérfana":
        return { color: "#6a1b9a", borderColor: "#38006b", flag: "H" }

      case "sin_web":
        return { color: "#f57c00", borderColor: "#bb4d00", flag: "W" }

      case "sin_telefono":
        return { color: "#0288d1", borderColor: "#01579b", flag: "T" }

      case "incompleto":
        return { color: "#fbc02d", borderColor: "#c49000", flag: "I" }

      case "especial":
        return { color: "#7b1fa2", borderColor: "#4a0072", flag: "*" }

      default:
        return { color: "#388e3c" }
    }
  }
}
