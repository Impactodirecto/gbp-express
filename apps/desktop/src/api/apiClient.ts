/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* apiClient.ts - src/api/apiClient.ts */
/* Cliente HTTP con BASE_URL fija para desarrollo */

const BASE_URL = "http://localhost:3000"; // host + puerto del backend local

export async function apiGet(path: string) {
  const url = `${BASE_URL}${path}`;
  const res = await fetch(url, { method: "GET" });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`GET ${url} -> ${res.status} ${text}`);
  }
  return res.json();
}
