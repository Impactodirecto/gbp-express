/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* DailyAgendaPanel.tsx - apps/web/src/components/DailyAgendaPanel.tsx */
/* Panel lateral de agenda diaria sincronizado con mapa */

import { Appointment } from "@/types/Appointment"

interface Props {
  appointments: Appointment[]
  onSelect: (appointmentId: string) => void
}

export default function DailyAgendaPanel({ appointments, onSelect }: Props) {
  return (
    <div style={{ padding: "12px", width: "280px" }}>
      {appointments.map((a) => (
        <div
          key={a.id}
          style={{
            padding: "10px",
            borderBottom: "1px solid #ddd",
            cursor: "pointer"
          }}
          onClick={() => onSelect(a.id)}
        >
          <div>{a.startTime}</div>
          <div>{a.address}</div>
        </div>
      ))}
    </div>
  )
}
