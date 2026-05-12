import { useNavigate } from "react-router-dom";

export default function PanelView() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col w-full h-full bg-gray-100 text-gray-900">

      {/* HEADER (ya lo pinta Layout, no aquí) */}

      {/* CONTENIDO PRINCIPAL */}
      <div className="flex-1 w-full px-10 py-10">

        <h2 className="text-3xl font-bold mb-6 tracking-wide text-center">
          Bienvenido a GBP Express
        </h2>

        <p className="text-lg text-gray-700 max-w-3xl text-center mx-auto mb-12">
          Aquí añadiremos estadísticas, filtros avanzados, accesos rápidos y toda la información general del proyecto GBP Express.
        </p>

        {/* ACCESOS RÁPIDOS */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {/* Explorador */}
          <div
            onClick={() => navigate("/explorer")}
            className="cursor-pointer bg-white shadow rounded-lg p-6 border hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold mb-2 text-[#2C89A0]">Explorador</h3>
            <p className="text-gray-600 text-sm">
              Buscar negocios, mover el mapa, filtrar fichas y ver resultados en tiempo real.
            </p>
          </div>

          {/* Resultados */}
          <div
            onClick={() => navigate("/resultados")}
            className="cursor-pointer bg-white shadow rounded-lg p-6 border hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold mb-2 text-[#2C89A0]">Resultados</h3>
            <p className="text-gray-600 text-sm">
              Consulta, exporta o analiza los negocios encontrados en la última búsqueda.
            </p>
          </div>

          {/* Memoria */}
          <div
            onClick={() => navigate("/memoria")}
            className="cursor-pointer bg-white shadow rounded-lg p-6 border hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold mb-2 text-[#2C89A0]">Memoria</h3>
            <p className="text-gray-600 text-sm">
              (En desarrollo) historial de búsquedas de la sesión.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
