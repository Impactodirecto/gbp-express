/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* OsmOverpassClient.ts - src/clients/OsmOverpassClient.ts */
/* Cliente Overpass: BBOX y AROUND; devuelve POIs con nombre, coords y datos básicos */

export type OsmPoi = {
  id?: string
  name?: string
  lat?: number
  lng?: number
  address?: string
  website?: string
  url?: string
  thumbnail?: string
}

function buildAddress(tags: Record<string, string> = {}): string {
  const parts = [
    [tags["addr:street"] || tags["addr:road"], tags["addr:housenumber"]].filter(Boolean).join(" "),
    tags["addr:city"] || tags["addr:town"] || tags["addr:village"],
    tags["addr:postcode"],
    tags["addr:country"]
  ].filter(Boolean)
  return parts.join(", ")
}

function mapElementsToPois(elements: any[], max: number): OsmPoi[] {
  const out: OsmPoi[] = []
  for (const el of elements ?? []) {
    const tags = el.tags ?? {}
    const name = tags.name as string | undefined
    if (!name) continue

    const lat = typeof el.lat === "number" ? el.lat : (el.center?.lat ?? null)
    const lng = typeof el.lon === "number" ? el.lon : (el.center?.lon ?? null)
    if (lat == null || lng == null) continue

    out.push({
      id: String(el.id),
      name,
      lat,
      lng,
      address: buildAddress(tags),
      website: tags.website || tags["contact:website"] || "",
      url: tags.website || tags["contact:website"] || "",
      thumbnail: ""
    })
    if (out.length >= max) break
  }
  return out
}

const KEYS = [
  "amenity",
  "shop",
  "tourism",
  "leisure",
  "office",
  "craft",
  "healthcare"
]
  .map((k) => `"${k}"`)
  .join(",")

/** POIs por BBOX visible */
export async function fetchPoisInBBox(
  south: number,
  west: number,
  north: number,
  east: number,
  max = 200
): Promise<OsmPoi[]> {
  const query = `
    [out:json][timeout:25];
    (
      node[${KEYS}][name](${south},${west},${north},${east});
      way[${KEYS}][name](${south},${west},${north},${east});
      relation[${KEYS}][name](${south},${west},${north},${east});
    );
    out center ${max};
  `.trim()

  const resp = await fetch("https://overpass-api.de/api/interpreter", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8" },
    body: new URLSearchParams({ data: query })
  })
  if (!resp.ok) return []

  const data = await resp.json()
  return mapElementsToPois(data.elements, max)
}

/** POIs por radio (metros) alrededor de lat/lng */
export async function fetchPoisNear(
  lat: number,
  lng: number,
  radiusMeters = 1200,
  max = 200
): Promise<OsmPoi[]> {
  const query = `
    [out:json][timeout:25];
    (
      node[${KEYS}][name](around:${radiusMeters},${lat},${lng});
      way[${KEYS}][name](around:${radiusMeters},${lat},${lng});
      relation[${KEYS}][name](around:${radiusMeters},${lat},${lng});
    );
    out center ${max};
  `.trim()

  const resp = await fetch("https://overpass-api.de/api/interpreter", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8" },
    body: new URLSearchParams({ data: query })
  })
  if (!resp.ok) return []

  const data = await resp.json()
  return mapElementsToPois(data.elements, max)
}
