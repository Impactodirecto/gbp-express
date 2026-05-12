/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* ZoneTableExportService.ts - src/services/ZoneTableExportService.ts */
/* Servicio de exportación de tabla de negocios a CSV y XLSX */

import * as XLSX from "xlsx"
import { ZoneViewData } from "../types/ZoneViewTypes"

export function exportZoneAsCSV(zone: ZoneViewData) {
  const rows = zone.businesses.map((b) => ({
    internalCode: b.internalCode,
    name: b.name,
    address: b.address,
    category: b.category,
    phone: b.phone,
    website: b.website,
    status: b.status
  }))

  const worksheet = XLSX.utils.json_to_sheet(rows)
  const csv = XLSX.utils.sheet_to_csv(worksheet)

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" })
  const link = document.createElement("a")
  link.href = URL.createObjectURL(blob)
  link.download = "negocios-zona.csv"
  link.click()
}

export function exportZoneAsXLSX(zone: ZoneViewData) {
  const rows = zone.businesses.map((b) => ({
    internalCode: b.internalCode,
    name: b.name,
    address: b.address,
    category: b.category,
    phone: b.phone,
    website: b.website,
    status: b.status
  }))

  const worksheet = XLSX.utils.json_to_sheet(rows)
  const workbook = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(workbook, worksheet, "Negocios")

  XLSX.writeFile(workbook, "negocios-zona.xlsx")
}
