/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* GbpSidebar.tsx - apps/desktop/src/components/GbpSidebar.tsx */
/* Panel lateral: escucha GbpPopupManager, muestra datos, Street View y acciones */

import { useEffect, useState, useMemo } from "react"
import GbpPopup from "../map/GbpPopupManager"

type SidebarData = {
  id: string | null
  title: string
  address: string
  lat: number
  lng: number
  url?: string
  thumbnail?: string
  rating?: number | null
  totalReviews?: number | null
  phone?: string
  website?: string
  openingHours?: string[]
  loading?: boolean
}

export default function GbpSidebar() {
  const [open, setOpen] = useState(false)
  const [data, setData] = useState<SidebarData | null>(null)

  useEffect(() => {
    return GbpPopup.subscribe((payload) => {
      if (!payload) {
        setOpen(false)
        setData(null)
      } else {
        setData(payload)
        setOpen(true)
      }
    })
  }, [])

  const photoUrl = useMemo(() => {
    if (!data) return null
    // 1) Si nos pasan thumbnail con URL absoluta, úsalo
    if (data.thumbnail && /^https?:\/\//i.test(data.thumbnail)) return data.thumbnail
    // 2) Street View estático por coordenadas (no necesita Places)
    const key = import.meta.env.VITE_GOOGLE_PLACES_API_KEY
    if (key && Number.isFinite(data.lat) && Number.isFinite(data.lng)) {
      const loc = `${data.lat},${data.lng}`
      return `https://maps.googleapis.com/maps/api/streetview?size=800x380&location=${encodeURIComponent(
        loc
      )}&key=${key}`
    }
    // 3) Fallback: avatar de letra
    return null
  }, [data])

  if (!open || !data) return null

  const handleClose = () => {
    setOpen(false)
    setData(null)
  }

  const handleCopyNAP = async () => {
    if (!data) return
    const napLines = [
      data.title || "",
      data.address || "",
      data.phone ? `Tel: ${data.phone}` : "",
      data.website ? `Web: ${data.website}` : "",
      data.url ? `Maps: ${data.url}` : ""
    ]
      .filter(Boolean)
      .join("\n")
    try {
      await navigator.clipboard.writeText(napLines)
    } catch {
      // no-op
    }
  }

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        right: 0,
        width: 420,
        height: "100vh",
        background: "#fff",
        boxShadow: "0 0 24px rgba(0,0,0,.18)",
        zIndex: 9999,
        display: "flex",
        flexDirection: "column"
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", padding: "12px 16px", borderBottom: "1px solid #eee" }}>
        <div style={{ fontSize: 20, fontWeight: 700, flex: 1 }}>{data.title || "Sin título"}</div>
        <button onClick={handleClose} style={{ fontSize: 18, lineHeight: 1 }}>X</button>
      </div>

      {/* Media */}
      <div style={{ padding: 16, paddingBottom: 0 }}>
        {photoUrl ? (
          <img
            src={photoUrl}
            alt={data.title}
            style={{ width: "100%", height: 190, objectFit: "cover", borderRadius: 8, background: "#0f172a" }}
          />
        ) : (
          <div
            style={{
              width: "100%",
              height: 190,
              borderRadius: 8,
              background: "#0f172a",
              color: "white",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 80,
              fontWeight: 800
            }}
          >
            {(data.title || "?").trim().charAt(0).toUpperCase()}
          </div>
        )}
      </div>

      {/* Body */}
      <div style={{ padding: 16, overflowY: "auto" }}>
        {data.address && <p style={{ margin: "8px 0" }}>{data.address}</p>}

        {(typeof data.rating === "number" || typeof data.totalReviews === "number") && (
          <p style={{ margin: "8px 0" }}>
            {typeof data.rating === "number" ? data.rating.toFixed(1) : ""} {typeof data.rating === "number" ? "★" : ""}
            {typeof data.totalReviews === "number" ? ` (${data.totalReviews})` : ""}
          </p>
        )}

        {data.phone && (
          <p style={{ margin: "8px 0" }}>
            <strong>Teléfono:</strong> {data.phone}
          </p>
        )}

        {data.website && (
          <p style={{ margin: "8px 0" }}>
            <strong>Web:</strong>{" "}
            <a href={data.website} target="_blank" rel="noreferrer">
              {data.website}
            </a>
          </p>
        )}

        {Array.isArray(data.openingHours) && data.openingHours.length > 0 && (
          <div style={{ marginTop: 12 }}>
            <strong>Horario:</strong>
            <ul style={{ marginTop: 6, paddingLeft: 16 }}>
              {data.openingHours.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Actions */}
        <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
          <button
            onClick={handleCopyNAP}
            style={{
              flex: 1,
              background: "#0f172a",
              color: "white",
              padding: "10px 12px",
              borderRadius: 8
            }}
          >
            Copiar NAP
          </button>

          <button
            style={{
              flex: 1,
              background: "#2563eb",
              color: "white",
              padding: "10px 12px",
              borderRadius: 8
            }}
          >
            Añadir a candidatos
          </button>
        </div>

        {data.url && (
          <div style={{ marginTop: 14 }}>
            <a href={data.url} target="_blank" rel="noreferrer">
              Ver en Google Maps
            </a>
          </div>
        )}
      </div>
    </div>
  )
}
