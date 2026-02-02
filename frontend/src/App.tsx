import { useState } from 'react';
import { useCryptos } from './hooks/useCryptos';
import { CryptoCard } from './components/CryptoCard';
import { PriceChart } from './components/PriceChart';
import type { Cryptocurrency } from './types/crypto.types';
import { CryptoSearch } from './components/CryptoSearch';
import { cryptoService } from './services/cryptoService';


function App() {
  const { cryptos, loading, error, lastUpdate, toggleWatchlist, refreshCryptos } = useCryptos();
  const [selectedCrypto, setSelectedCrypto] = useState<Cryptocurrency | null>(null);
  const [timeRange, setTimeRange] = useState<number>(24);
  

  const handleRefresh = async () => {
  await refreshCryptos();
};

const handleDeleteCrypto = async (crypto: Cryptocurrency) => {
  try {
    await cryptoService.deleteCrypto(crypto.id);
    await refreshCryptos();
    alert(`${crypto.name} eliminado exitosamente`);
  } catch (err: any) {
    alert('Error al eliminar criptomoneda');
    console.error(err);
  }
};

  

  const watchlistCryptos = cryptos.filter(c => c.in_watchlist);
  const otherCryptos = cryptos.filter(c => !c.in_watchlist);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold">📊 CryptoInvestment Dashboard</h1>
          <p className="text-blue-100 mt-1">
            Monitoreo en tiempo real de criptomonedas
          </p>
          <div className="flex items-center gap-4 mt-4">
            <button
              onClick={handleRefresh}
              className="bg-white text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors font-medium"
            >
              🔄 Actualizar
            </button>
            <p className="text-sm text-blue-100">
              Última actualización: {lastUpdate.toLocaleTimeString('es-CO')}
            </p>
            <p className="text-sm bg-blue-700 px-3 py-1 rounded-full">
              Auto-refresh: 60s
            </p>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Search Component */}
  {!loading && !error && (
    <CryptoSearch onCryptoAdded={refreshCryptos} />
  )}
        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-600">Cargando criptomonedas...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-800 font-medium">⚠️ {error}</p>
            <p className="text-red-600 text-sm mt-1">
              check your console for more info http://localhost:3000
            </p>
          </div>
        )}

        {/* Chart Modal */}
        {selectedCrypto && (
          <div className="bg-white rounded-lg shadow-xl p-6 mb-8">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-2xl font-bold">{selectedCrypto.name} ({selectedCrypto.symbol})</h2>
              </div>
              <button
                onClick={() => setSelectedCrypto(null)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>

            <div className="flex gap-2 mb-4">
              {[24, 168, 720].map(hours => (
                <button
                  key={hours}
                  onClick={() => setTimeRange(hours)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    timeRange === hours
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {hours === 24 ? '24h' : hours === 168 ? '7d' : '30d'}
                </button>
              ))}
            </div>

            <PriceChart 
              crypto_id={selectedCrypto.id} 
              symbol={selectedCrypto.symbol}
              hours={timeRange}
            />
          </div>
        )}

        {/* Watchlist Section */}
        {!loading && watchlistCryptos.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              ⭐ Mi Watchlist ({watchlistCryptos.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {watchlistCryptos.map(crypto => (
                <CryptoCard
                  key={crypto.id}
                  crypto={crypto}
                  onToggleWatchlist={toggleWatchlist}
                  onViewChart={setSelectedCrypto}
                  onDelete={handleDeleteCrypto}
                />
              ))}
            </div>
          </div>
        )}

        {/* All Cryptos Section */}
        {!loading && otherCryptos.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              📈 Todas las Criptomonedas ({otherCryptos.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherCryptos.map(crypto => (
                <CryptoCard
                  key={crypto.id}
                  crypto={crypto}
                  onToggleWatchlist={toggleWatchlist}
                  onViewChart={setSelectedCrypto}
                  onDelete={handleDeleteCrypto}
                />
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
