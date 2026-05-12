export default function Dashboard() {
  return (
    <div className="p-8">

      <h1 className="text-2xl font-bold mb-6 text-gray-800">
        Resumen de tus ubicaciones de Google Business Profile
      </h1>

      <div className="grid grid-cols-3 gap-6">

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-2">Ubicaciones</h3>
          <p className="text-3xl font-bold text-[#2C89A0]">12</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-2">Reseñas totales</h3>
          <p className="text-3xl font-bold text-[#2C89A0]">640</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-2">Media general</h3>
          <p className="text-3xl font-bold text-[#2C89A0]">4.6</p>
        </div>

      </div>
    </div>
  );
}
