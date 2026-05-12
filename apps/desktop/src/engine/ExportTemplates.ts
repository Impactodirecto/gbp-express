/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* ExportTemplates.ts - src/engine/ExportTemplates.ts */
/* Plantillas preconfiguradas para exportación de datos */

export const ExportTemplates = {
  zonaCompleta: {
    id: "zonaCompleta",
    label: "Zona Completa",
    columns: [
      "id",
      "nombre",
      "direccion",
      "categoria",
      "lat",
      "lng",
      "rating",
      "phone",
      "website",
      "origenZona"
    ],
    mapFn: (biz) => ({
      id: biz.id,
      nombre: biz.name,
      direccion: biz.address,
      categoria: biz.category,
      lat: biz.lat,
      lng: biz.lng,
      rating: biz.rating,
      phone: biz.phone,
      website: biz.website,
      origenZona: biz.zoneId
    })
  },

  oportunidades: {
    id: "oportunidades",
    label: "Lista de Oportunidades",
    columns: [
      "id",
      "nombre",
      "categoria",
      "indicador",
      "lat",
      "lng",
      "prioridad"
    ],
    mapFn: (biz) => ({
      id: biz.id,
      nombre: biz.name,
      categoria: biz.category,
      indicador: biz.mainIndicator,
      lat: biz.lat,
      lng: biz.lng,
      prioridad: biz.priority || ""
    })
  },

  rutaComercial: {
    id: "rutaComercial",
    label: "Ruta Comercial del Agente",
    columns: [
      "orden",
      "nombre",
      "direccion",
      "lat",
      "lng",
      "nota"
    ],
    mapFn: (biz, idx) => ({
      orden: idx + 1,
      nombre: biz.name,
      direccion: biz.address,
      lat: biz.lat,
      lng: biz.lng,
      nota: biz.note || ""
    })
  },

  informeSupervisor: {
    id: "informeSupervisor",
    label: "Informe Supervisor XLSX",
    columns: [
      "id",
      "nombre",
      "direccion",
      "categoria",
      "lat",
      "lng",
      "horarioCompleto",
      "rating",
      "phone",
      "website",
      "estadoFicha",
      "origenZona",
      "ultimaActualizacion"
    ],
    mapFn: (biz) => ({
      id: biz.id,
      nombre: biz.name,
      direccion: biz.address,
      categoria: biz.category,
      lat: biz.lat,
      lng: biz.lng,
      horarioCompleto: biz.hasFullSchedule,
      rating: biz.rating,
      phone: biz.phone,
      website: biz.website,
      estadoFicha: biz.status,
      origenZona: biz.zoneId,
      ultimaActualizacion: biz.updatedAt
    })
  }
}

export function applyTemplate(templateId, businesses) {
  const template = ExportTemplates[templateId]
  if (!template) return []

  return businesses.map((b, index) => template.mapFn(b, index))
}
