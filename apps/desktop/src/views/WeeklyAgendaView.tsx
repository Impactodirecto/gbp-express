/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* WeeklyAgendaView.tsx - apps/web/src/views/WeeklyAgendaView.tsx */
/* Vista semanal de agenda de citas */

import { Appointment } from "@/types/Appointment"

interface Props {
  appointments: Appointment[]
}

export default function WeeklyAgendaView({ appointments }: Props) {
  const grouped: Record<string, Appointment[]> = {}

  appointments.forEach((a) => {
    if (!grouped[a.date]) grouped[a.date] = []
    grouped[a.date].push(a)
  })

  return (
    <div style={{ padding: "12px" }}>
      {Object.keys(grouped).map((day) => (
        <div key={day} style={{ marginBottom: "12px" }}>
          <strong>{day}</strong>
          {grouped[day].map((a) => (
            <div key={a.id} style={{ padding: "6px 0" }}>
              {a.startTime} · {a.address}
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
