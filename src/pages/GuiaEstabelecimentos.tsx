import EstablishmentMap from '../components/map/EstablishmentMap';

export default function GuiaEstabelecimentos() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-1 h-8 bg-blue-500 rounded-full" />
          <h1 className="text-3xl font-bold text-gray-900">Guia de Estabelecimentos</h1>
        </div>
        <p className="text-gray-500 text-sm ml-4">
          Encontre restaurantes, mercados, cafeterias, adegas e fornecedores de food service em São Paulo e região.
        </p>
      </div>

      <EstablishmentMap />
    </div>
  );
}
