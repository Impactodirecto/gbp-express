/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* AppointmentModal.tsx - apps/web/src/components/AppointmentModal.tsx */
/* Modal de gestión de citas */

import { Appointment } from "@/types/Appointment"

interface Props {
  appointment: Appointment
  onClose: () => void
  onStatusChange: (status: string) => void
  onSaveNotes: (before?: string, after?: string) => void
}

export default function AppointmentModal({
  appointment,
  onClose,
  onStatusChange,
  onSaveNotes
}: Props) {
  return (
    <div style={{ padding: "16px" }}>
      <h3>{appointment.address}</h3>

      <div>{appointment.date} · {appointment.startTime}</div>

      <div>
        <label>Estado</label>
        <select
          value={appointment.status}
          onChange={(e) => onStatusChange(e.target.value)}
        >
          <option value="scheduled">Programada</option>
          <option value="en_route">En ruta</option>
          <option value="completed">Completada</option>
          <option value="cancelled">Cancelada</option>
        </select>
      </div>

      <div>
        <label>Notas</label>
        <textarea />
      </div>

      <button onClick={onClose}>Cerrar</button>
    </div>
  )
}
