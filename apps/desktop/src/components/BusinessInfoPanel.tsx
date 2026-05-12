// IMPACTO DIRECTO DIGITAL S.L. - Gbp Express
// BusinessInfoPanel.tsx - src/components/BusinessInfoPanel.tsx
// [Panel lateral flotante para mostrar información completa del negocio vía Places Details API]

import React from "react";

interface BusinessInfoPanelProps {
  open: boolean;
  onClose: () => void;
  data: any | null;
}

const BusinessInfoPanel: React.FC<BusinessInfoPanelProps> = ({ open, onClose, data }) => {
  return (
    <div
      className={`fixed top-0 right-0 h-full w-[420px] bg-white shadow-2xl border-l border-gray-300 transition-transform duration-300 z-[9999]
      ${open ? "translate-x-0" : "translate-x-full"}`}
    >
      {/* HEADER */}
      <div className="w-full px-4 py-3 bg-[#2C89A0] text-white font-semibold flex justify-between items-center select-none">
        <span>Información del negocio</span>
        <button
          onClick={onClose}
          className="bg-white text-[#2C89A0] px-3 py-1 rounded-md font-bold"
        >
          Cerrar
        </button>
      </div>

      {/* CONTENIDO */}
      <div className="p-4 overflow-y-auto h-[calc(100%-60px)]">
        {!data && (
          <p className="text-gray-400 text-sm">
            Selecciona un negocio en el mapa para ver los detalles.
          </p>
        )}

        {data && (
          <div className="space-y-4">

            {/* Nombre */}
            <h2 className="text-xl font-semibold">{data.name || "Sin nombre"}</h2>

            {/* Dirección */}
            {data.formatted_address && (
              <p className="text-gray-700">
                <strong>Dirección:</strong><br />
                {data.formatted_address}
              </p>
            )}

            {/* Teléfono */}
            {data.international_phone_number && (
              <p className="text-gray-700">
                <strong>Teléfono:</strong><br />
                {data.international_phone_number}
              </p>
            )}

            {/* Web */}
            {data.website && (
              <p className="text-gray-700">
                <strong>Web:</strong><br />
                <a
                  href={data.website}
                  target="_blank"
                  className="text-blue-600 underline"
                >
                  {data.website}
                </a>
              </p>
            )}

            {/* Rating */}
            {data.rating && (
              <p className="text-gray-700">
                <strong>Valoración:</strong> {data.rating} ⭐
              </p>
            )}

            {/* Google Maps */}
            {data.url && (
              <a
                href={data.url}
                target="_blank"
                className="block mt-4 bg-[#2C89A0] text-white px-4 py-2 rounded-md text-center font-semibold"
              >
                Ver en Google Maps
              </a>
            )}

          </div>
        )}
      </div>
    </div>
  );
};

export default BusinessInfoPanel;
