/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* OsmClient.ts - apps/desktop/src/map/services/OsmClient.ts */
/* Utilidades OSM: buscar POIs, extraer NAP, formatear dirección y horario */

const OVERPASS = "https://overpass-api.de/api/interpreter"
const NOMINATIM_REVERSE =
  "https://nominatim.openstreetmap.org/reverse?format=jsonv2&accept-language=es"

/** Descarga POIs alrededor de un punto (máx ~60) con tags útiles */
export async function fetchPOIsAround(
  lat: number,
  lng: number,
  radiusMeters = 800
): Promise<OSMElement[]> {
  // Radios pequeños para ciudades medianas; ajustable
  const q = `
    [out:json][timeout:25];
    (
      node
        ["name"]
        ["amenity"|"shop"|"tourism"|"office"|"craft"|"leisure"]
        (around:${radiusMeters},${lat},${lng});
      way
        ["name"]
        ["amenity"|"shop"|"tourism"|"office"|"craft"|"leisure"]
        (around:${radiusMeters},${lat},${lng});
      relation
        ["name"]
        ["amenity"|"shop"|"tourism"|"office"|"craft"|"leisure"]
        (around:${radiusMeters},${lat},${lng});
    );
    out center 60;  // limitado a 60 resultados
  `.trim()

  const res = await fetch(OVERPASS, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8" },
    body: `data=${encodeURIComponent(q)}`
  })
  if (!res.ok) return []
  const json = (await res.json()) as OverpassResponse
  const els = (json.elements || []).map(toElement)
  return els
}

/** Heurística: devuelve el mejor POI cerca del punto cuyo nombre se parezca */
export async function findBestPOI(
  nameOrFallback: string | undefined,
  lat: number,
  lng: number
): Promise<OSMElement | null> {
  const around = await fetchPOIsAround(lat, lng, 300) // radio corto para clic
  if (!around.length) return null
  if (!nameOrFallback) return around[0]

  const target = normalize(nameOrFallback)
  let best: OSMElement | null = null
  let bestScore = -1
  for (const el of around) {
    const s = similarity(target, normalize(el.name || ""))
    if (s > bestScore) {
      bestScore = s
      best = el
    }
  }
  return best
}

/** Reverse geocoding (Nominatim) cuando no hay addr:* en tags */
export async function reverseAddress(lat: number, lng: number): Promise<string> {
  const url = `${NOMINATIM_REVERSE}&lat=${lat}&lon=${lng}`
  const res = await fetch(url, { headers: { Accept: "application/json" } })
  if (!res.ok) return ""
  const j = (await res.json()) as any
  return j?.display_name || ""
}

/** Dirección bonita a partir de tags addr:* si existen */
export function formatAddressFromTags(tags: Record<string, string> | undefined): string {
  if (!tags) return ""
  const parts = [
    [tags["addr:road"], tags["addr:house_number"]].filter(Boolean).join(" "),
    tags["addr:neighbourhood"],
    tags["addr:suburb"],
    tags["addr:city"] || tags["addr:town"] || tags["addr:village"],
    tags["addr:state"],
    tags["addr:postcode"]
  ]
    .filter(Boolean)
    .join(", ")
  return parts
}

/** Extrae teléfono estandarizado si existe */
export function extractPhone(tags: Record<string, string> | undefined): string {
  if (!tags) return ""
  const raw = tags["phone"] || tags["contact:phone"] || ""
  return raw.trim()
}

/** Extrae website si existe */
export function extractWebsite(tags: Record<string, string> | undefined): string {
  if (!tags) return ""
  return (tags["website"] || tags["contact:website"] || "").trim()
}

/** Devuelve horario humano si existe en tags */
export function extractOpeningHoursHuman(tags: Record<string, string> | undefined): string {
  if (!tags) return ""
  const raw = tags["opening_hours"] || ""
  if (!raw) return ""
  // Conversión simple a varias líneas: separa por ';' y reemplaza abreviaturas comunes
  return raw
    .split(";")
    .map((s) =>
      s
        .trim()
        .replace(/\bMo\b/g, "Lun")
        .replace(/\bTu\b/g, "Mar")
        .replace(/\bWe\b/g, "Mié")
        .replace(/\bTh\b/g, "Jue")
        .replace(/\bFr\b/g, "Vie")
        .replace(/\bSa\b/g, "Sáb")
        .replace(/\bSu\b/g, "Dom")
    )
    .join("\n")
}

/* --------------------------- Tipos & helpers --------------------------- */

export type OSMElement = {
  id: string
  name?: string
  lat: number
  lng: number
  tags?: Record<string, string>
}

type OverpassResponse = {
  elements: Array<
    | {
        type: "node"
        id: number
        lat: number
        lon: number
        tags?: Record<string, string>
      }
    | {
        type: "way" | "relation"
        id: number
        center?: { lat: number; lon: number }
        tags?: Record<string, string>
      }
  >
}

function toElement(el: OverpassResponse["elements"][number]): OSMElement {
  const center =
    "lat" in el
      ? { lat: el.lat, lon: el.lon }
      : el.center || { lat: 0, lon: 0 }
  const name = el.tags?.name
  return {
    id: `${el.type}/${el.id}`,
    name: name,
    lat: center.lat,
    lng: center.lon,
    tags: el.tags || {}
  }
}

function normalize(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
}

function similarity(a: string, b: string) {
  if (!a || !b) return 0
  if (a === b) return 1
  // coeficiente simple: intersección de tokens / media de longitudes
  const A = new Set(a.split(" "))
  const B = new Set(b.split(" "))
  const inter = [...A].filter((t) => B.has(t)).length
  return inter / ((A.size + B.size) / 2)
}
