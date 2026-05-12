import { useState } from "react";

export default function LocationManager() {
  const [locations] = useState([]);

  return (
    <div className="p-8">

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Gestión de Ubicaciones
        </h1>

        <button
          className="px-4 py-2 rounded bg-[#2C89A0] text-white font-semibold hover:bg-[#287d91]"
        >
          Nueva Ubicación
        </button>
      </div>

      <div className="bg-white shadow rounded-lg p-6">
        {locations.length === 0 ? (
          <p className="text-gray-600">No hay ubicaciones registradas.</p>
        ) : (
          <p>Renderizar aquí lista real…</p>
        )}
      </div>
    </div>
  );
}
