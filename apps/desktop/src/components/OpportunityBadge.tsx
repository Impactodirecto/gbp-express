/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* OpportunityBadge.tsx - apps/web/src/components/OpportunityBadge.tsx */
/* Indicadores visuales de oportunidad para fichas de negocio */

interface Props {
  hasWebsite?: boolean
  hasPhone?: boolean
  status?: string
}

export default function OpportunityBadge({ hasWebsite, hasPhone, status }: Props) {
  const badges: string[] = []

  if (!hasWebsite) badges.push("Sin web")
  if (!hasPhone) badges.push("Sin teléfono")
  if (status === "orphan") badges.push("Huérfana")
  if (status === "unverified") badges.push("No verificada")

  if (!badges.length) return null

  return (
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
      {badges.map((b) => (
        <span
          key={b}
          style={{
            fontSize: 11,
            padding: "2px 6px",
            background: "#ffeded",
            color: "#c00",
            borderRadius: 4
          }}
        >
          {b}
        </span>
      ))}
    </div>
  )
}
