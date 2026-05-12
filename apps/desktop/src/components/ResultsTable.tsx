import { useResultsStore } from "../store/useResultsStore";

export default function ResultsTable() {
  const results = useResultsStore((state: any) => state.results);
  if (!results || results.length === 0) {
    return (
      <div className="text-gray-500 p-4">
        No hay resultados para mostrar.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-left text-sm">
        <thead>
          <tr className="border-b bg-gray-100">
            <th className="px-3 py-2">Nombre</th>
            <th className="px-3 py-2">Dirección</th>
            <th className="px-3 py-2">Teléfono</th>
            <th className="px-3 py-2">Rating</th>
            <th className="px-3 py-2">Acciones</th>
          </tr>
        </thead>

        <tbody>
          {results.map((item: any, index: number) => (
            <tr key={index} className="border-b hover:bg-gray-50">
              <td className="px-3 py-2">{item.name}</td>
              <td className="px-3 py-2">{item.address}</td>
              <td className="px-3 py-2">{item.phone}</td>
              <td className="px-3 py-2">{item.rating}</td>
              <td className="px-3 py-2">
                <button className="text-indigo-600 font-medium">
                  Ver detalles
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
