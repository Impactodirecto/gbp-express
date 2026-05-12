/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* ZoneReportPdfService.ts - src/services/ZoneReportPdfService.ts */
/* Generación de informe PDF de zona para agentes */

import jsPDF from "jspdf"
import autoTable from "jspdf-autotable"
import { ZoneViewData } from "../types/ZoneViewTypes"

export function generateZoneReportPDF(
  zone: ZoneViewData,
  mapImageBase64: string
) {
  const pdf = new jsPDF("landscape", "mm", "a4")

  // Portada
  pdf.setFontSize(18)
  pdf.text(`Informe de Zona: ${zone.name}`, 14, 20)

  pdf.setFontSize(11)
  pdf.text(`Agente: ${zone.agentName ?? "N/D"}`, 14, 30)
  pdf.text(`Fecha: ${new Date().toLocaleDateString()}`, 14, 38)

  // Mapa
  pdf.addImage(mapImageBase64, "PNG", 14, 45, 260, 120)

  // Nueva página para tabla
  pdf.addPage()

  autoTable(pdf, {
    startY: 20,
    head: [[
      "Código",
      "Nombre",
      "Dirección",
      "Categoría",
      "Teléfono",
      "Web",
      "Estado GBP"
    ]],
    body: zone.businesses.map((b) => ([
      b.internalCode,
      b.name,
      b.address ?? "",
      b.category ?? "",
      b.phone ?? "",
      b.website ?? "",
      b.status ?? ""
    ]))
  })

  pdf.save(`informe-zona-${zone.code}.pdf`)
}
