/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* AppointmentPinFactory.ts - apps/web/src/map/AppointmentPinFactory.ts */
/* Creación de pines diferenciados para citas */

import L from "leaflet"
import { Appointment } from "@/types/Appointment"

function getColorByStatus(status: string) {
  switch (status) {
    case "scheduled":
      return "#0066ff"
    case "en_route":
      return "#ff9800"
    case "completed":
      return "#2e7d32"
    case "cancelled":
      return "#b71c1c"
    default:
      return "#555"
  }
}

export function createAppointmentPin(appointment: Appointment) {
  const color = getColorByStatus(appointment.status)

  const icon = L.divIcon({
    className: "appointment-pin",
    html: `
      <div style="
        width: 18px;
        height: 18px;
        background: ${color};
        border-radius: 50%;
        border: 2px solid #000;
      "></div>
    `,
    iconSize: [22, 22],
    iconAnchor: [11, 11]
  })

  return L.marker([appointment.lat, appointment.lng], { icon })
}
