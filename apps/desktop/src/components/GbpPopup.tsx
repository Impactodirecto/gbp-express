/* IMPACTO DIRECTO DIGITAL S.L. - Gbp Express */
/* GbpPopup.tsx - src/components/GbpPopup.tsx */
/* Popup flotante suscrito a GbpPopupManager para mostrar ficha al hacer clic en un pin */

import { useEffect, useState } from "react"
import GbpPopupManager from "../map/GbpPopupManager"

type Payload = {
  id: string | null
  title: string
  address?: string
  lat?: number
  lng?: number
  url?: string
  thumbnail?: string
} | null

export default function GbpPopup() {
  const [data, setData] = useState<Payload>(null)

  useEffect(() => {
    const unsub = GbpPopupManager.subscribe((p) => setData(p))
    return () => unsub()
  }, [])

  if (!data) return null

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/40"
        onClick={() => GbpPopupManager.close()}
      />

      <div className="relative bg-white rounded-xl shadow-2xl w-[min(92vw,560px)]">

        {/* header */}
        <div className="p-4 border-b flex items-center justify-between">
          <h3 className="text-lg font-semibold truncate">
            {data.title || "Negocio sin nombre"}
          </h3>
          <button
            className="px-3 py-1 rounded-md border hover:bg-gray-50"
            onClick={() => GbpPopupManager.close()}
          >
            Cerrar
          </button>
        </div>

        {/* body */}
        <div className="p-4 flex gap-4">
          {data.thumbnail ? (
            <img
              src={data.thumbnail}
              alt={data.title}
              className="w-24 h-24 object-cover rounded-lg border"
            />
          ) : (
            <div className="w-24 h-24 rounded-lg border flex items-center justify-center text-xs text-gray-500">
              Sin imagen
            </div>
          )}

          <div className="flex-1 min-w-0">
            {data.address ? (
              <p className="text-sm text-gray-700">{data.address}</p>
            ) : (
              <p className="text-sm text-gray-500">Sin dirección</p>
            )}

            <div className="mt-2 grid grid-cols-2 gap-2">
              {Number.isFinite(data.lat) && Number.isFinite(data.lng) && (
                <a
                  className="text-sm underline text-blue-600 hover:text-blue-700 truncate"
                  href={`https://www.google.com/maps?q=${data.lat},${data.lng}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Ver en Google Maps
                </a>
              )}

              {data.url ? (
                <a
                  className="text-sm underline text-blue-600 hover:text-blue-700 truncate"
                  href={data.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  Sitio web
                </a>
              ) : (
                <span className="text-sm text-gray-400">Sin web</span>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
