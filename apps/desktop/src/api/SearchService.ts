/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* SearchService.ts - src/api/SearchService.ts */
/* Servicio de búsqueda: query + país (por defecto ES) */

import { apiGet } from "./apiClient";

type SearchParams = {
  query: string;
  country?: string; // opcional
};

export async function searchBusinesses(params: SearchParams) {
  const q = encodeURIComponent(params.query ?? "");
  const country = encodeURIComponent(params.country ?? "ES"); // por defecto ES
  return apiGet(`/search?query=${q}&country=${country}`);
}
