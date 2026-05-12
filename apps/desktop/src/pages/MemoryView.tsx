import { useState } from "react";

export default function MemoryView() {
  const [history, setHistory] = useState([
    { id: 1, type: "búsqueda", text: "Dentistas en Córdoba" },
    { id: 2, type: "ficha", text: "Clínica Dental Roma" },
    { id: 3, type: "zona", text: "Centro Córdoba (custom URL)" },
  ]);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Memoria de Sesión</h1>

      <div className="bg-white shadow rounded-lg p-6">
        {history.length === 0 ? (
          <p className="text-gray-600">Aún no hay elementos guardados.</p>
        ) : (
          <ul className="divide-y divide-gray-200">
            {history.map((item) => (
              <li key={item.id} className="py-3">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-semibold text-gray-800">{item.text}</p>
                    <p className="text-gray-500 text-sm">Tipo: {item.type}</p>
                  </div>

                  <button className="px-3 py-1 rounded bg-[#2C89A0] text-white text-sm hover:bg-[#287d91]">
                    Reabrir
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
