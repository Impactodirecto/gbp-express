/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* BusinessFilterService.ts - apps/web/src/services/BusinessFilterService.ts */
/* Aplicación de filtros operativos sobre negocios */

interface Business {
  id: string
  opportunity?: boolean
  rating?: number
  flags?: string[]
  priority?: string
  status?: string
}

interface FilterOptions {
  opportunity?: boolean
  minRating?: number
  flags?: string[]
  priority?: string
  status?: string
}

export function applyFilters(
  businesses: Business[],
  filters: FilterOptions
): Business[] {
  return businesses.filter((b) => {
    if (filters.opportunity && !b.opportunity) return false
    if (filters.minRating && (b.rating ?? 0) < filters.minRating) return false
    if (filters.priority && b.priority !== filters.priority) return false
    if (filters.status && b.status !== filters.status) return false
    if (filters.flags && filters.flags.length) {
      if (!b.flags || !filters.flags.every((f) => b.flags!.includes(f)))
        return false
    }
    return true
  })
}
