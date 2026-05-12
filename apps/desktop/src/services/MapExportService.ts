/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* MapExportService.ts - src/services/MapExportService.ts */
/* Servicio de exportación del mapa a imagen y PDF */

import html2canvas from "html2canvas"
import jsPDF from "jspdf"

export async function exportMapAsImage(mapElementId: string) {
  const element = document.getElementById(mapElementId)
  if (!element) return

  const canvas = await html2canvas(element)
  const link = document.createElement("a")
  link.download = "mapa-zona.png"
  link.href = canvas.toDataURL("image/png")
  link.click()
}

export async function exportMapAsPDF(mapElementId: string) {
  const element = document.getElementById(mapElementId)
  if (!element) return

  const canvas = await html2canvas(element)
  const imgData = canvas.toDataURL("image/png")

  const pdf = new jsPDF("landscape", "mm", "a4")
  const width = pdf.internal.pageSize.getWidth()
  const height = (canvas.height * width) / canvas.width

  pdf.addImage(imgData, "PNG", 0, 0, width, height)
  pdf.save("mapa-zona.pdf")
}
