/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* BusinessTechSheet.tsx - src/components/BusinessTechSheet.tsx */
/* Ficha técnica responsiva del negocio seleccionado */

import { useSelectedBusinessStore } from "../store/selectedBusinessStore"
import { useEffect, useState } from "react"

function isMobileViewport() {
  return window.innerWidth <= 768
}

export default function BusinessTechSheet() {
  const { business, isOpen, closeBusiness } = useSelectedBusinessStore()
  const [isMobile, setIsMobile] = useState(isMobileViewport())

  useEffect(() => {
    const onResize = () => setIsMobile(isMobileViewport())
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [])

  if (!isOpen || !business) return null

  const containerStyle: React.CSSProperties = isMobile
    ? {
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "50%",
        background: "white",
        zIndex: 1000,
        boxShadow: "0 2px 12px rgba(0,0,0,0.25)",
        overflowY: "auto"
      }
    : {
        position: "fixed",
        top: 0,
        left: 0,
        width: "320px",
        height: "100%",
        background: "white",
        zIndex: 900,
        boxShadow: "2px 0 12px rgba(0,0,0,0.15)",
        overflowY: "auto"
      }

  return (
    <div style={containerStyle}>
      <div style={{ padding: "12px 16px", borderBottom: "1px solid #ddd" }}>
        <div style={{ fontSize: 18, fontWeight: 600 }}>{business.name}</div>
        <div style={{ fontSize: 12, color: "#666" }}>{business.internalCode}</div>
      </div>

      <div style={{ padding: "12px 16px", fontSize: 14 }}>
        <div><strong>Dirección:</strong> {business.address ?? "N/D"}</div>
        <div><strong>Categoría:</strong> {business.category ?? "N/D"}</div>
        <div><strong>Teléfono:</strong> {business.phone ?? "N/D"}</div>
        <div><strong>Web:</strong> {business.website ?? "N/D"}</div>
        <div><strong>Horario:</strong> {business.hours ?? "N/D"}</div>
        <div><strong>Estado GBP:</strong> {business.status ?? "N/D"}</div>
      </div>

      <div style={{ padding: "12px 16px" }}>
        <button onClick={closeBusiness}>Cerrar</button>
      </div>
    </div>
  )
}
