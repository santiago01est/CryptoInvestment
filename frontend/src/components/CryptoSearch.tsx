import { useState } from 'react';
import { cryptoService } from '../services/cryptoService';

interface SearchResult {
  id: number;
  name: string;
  symbol: string;
}

interface CryptoSearchProps {
  onCryptoAdded: () => void;
}

export const CryptoSearch = ({ onCryptoAdded }: CryptoSearchProps) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showResults, setShowResults] = useState(false);

  const handleSearch = async () => {
    if (query.trim().length < 2) {
      setError('Ingresa al menos 2 caracteres');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const data = await cryptoService.searchCrypto(query);
      setResults(data.slice(0, 10)); // Primeros 10 resultados
      setShowResults(true);
    } catch (err: any) {
      setError('Error buscando criptomonedas');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddCrypto = async (result: SearchResult) => {
    try {
      await cryptoService.addCrypto(result.symbol, result.name, result.id);
      alert(`${result.name} (${result.symbol}) agregado exitosamente`);
      setQuery('');
      setResults([]);
      setShowResults(false);
      onCryptoAdded();
    } catch (err: any) {
      if (err.response?.status === 409) {
        alert('Esta criptomoneda ya existe en tu dashboard');
      } else {
        alert('Error al agregar criptomoneda');
      }
      console.error(err);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-xl font-bold text-gray-900 mb-4">
        🔍 Buscar y Agregar Criptomonedas
      </h2>
      
      <div className="flex gap-2">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          placeholder="Buscar por símbolo (ej: DOGE, ADA, DOT)..."
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
        />
        <button
          onClick={handleSearch}
          disabled={loading}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400"
        >
          {loading ? '🔄' : '🔍'} Buscar
        </button>
      </div>

      {error && (
        <p className="text-red-600 text-sm mt-2">{error}</p>
      )}

      {showResults && results.length > 0 && (
        <div className="mt-4 border border-gray-200 rounded-lg max-h-96 overflow-y-auto">
          <table className="w-full">
            <thead className="bg-gray-50 sticky top-0">
              <tr>
                <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Símbolo</th>
                <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Nombre</th>
                <th className="px-4 py-2 text-right text-sm font-semibold text-gray-700">Acción</th>
              </tr>
            </thead>
            <tbody>
              {results.map((result) => (
                <tr key={result.id} className="border-t border-gray-200 hover:bg-gray-50">
                  <td className="px-4 py-3 font-bold text-gray-900">{result.symbol}</td>
                  <td className="px-4 py-3 text-gray-700">{result.name}</td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => handleAddCrypto(result)}
                      className="bg-green-600 text-white px-4 py-1 rounded-lg hover:bg-green-700 transition-colors text-sm"
                    >
                      ➕ Agregar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showResults && results.length === 0 && !loading && (
        <p className="text-gray-500 text-center mt-4">No se encontraron resultados</p>
      )}
    </div>
  );
};
