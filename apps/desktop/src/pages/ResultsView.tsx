import ResultsTable from "../components/ResultsTable";

export default function ResultsView() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Resultados</h1>

      <div className="bg-white shadow rounded-lg p-6">
        <ResultsTable />
      </div>
    </div>
  );
}
