/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* ExportEngine.ts - src/engine/ExportEngine.ts */
/* Motor de exportación a CSV y XLSX para zonas, indicadores y listas filtradas */

import * as XLSX from "xlsx"

export function exportToCSV(rows, filename = "export.csv") {
  if (!rows?.length) return

  const headers = Object.keys(rows[0])
  const lines = [
    headers.join(","),
    ...rows.map((r) => headers.map((h) => clean(r[h])).join(","))
  ]

  downloadFile(lines.join("\n"), filename, "text/csv")
}

export function exportToXLSX(rows, filename = "export.xlsx") {
  if (!rows?.length) return

  const worksheet = XLSX.utils.json_to_sheet(rows)
  const workbook = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(workbook, worksheet, "Datos")

  XLSX.writeFile(workbook, filename)
}

function clean(value) {
  if (value === undefined || value === null) return ""
  if (typeof value === "string") return value.replace(/,/g, " ")
  return String(value)
}

function downloadFile(content, filename, mime) {
  const blob = new Blob([content], { type: mime })
  const url = URL.createObjectURL(blob)

  const link = document.createElement("a")
  link.href = url
  link.download = filename
  link.click()

  URL.revokeObjectURL(url)
}
