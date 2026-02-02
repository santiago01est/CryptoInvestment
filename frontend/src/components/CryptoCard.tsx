import type { Cryptocurrency } from '../types/crypto.types';
import { formatPrice, formatVolume, formatPercentage, getPercentageColor } from '../utils/formatters';

interface CryptoCardProps {
  crypto: Cryptocurrency;
  onToggleWatchlist: (crypto: Cryptocurrency) => void;
  onViewChart: (crypto: Cryptocurrency) => void;
  onDelete: (crypto: Cryptocurrency) => void;
}

export const CryptoCard = ({ crypto, onToggleWatchlist, onViewChart, onDelete }: CryptoCardProps) => {
    const handleDelete = () => {
    const confirmed = window.confirm(
      `¿Estás seguro de eliminar ${crypto.name} (${crypto.symbol})?\n\n` +
      `Esto borrará:\n` +
      `• La criptomoneda\n` +
      `• Todo su historial de precios\n` +
      `• Su registro en la watchlist\n\n` +
      `Esta acción NO se puede deshacer.`
    );
    
    if (confirmed) {
      onDelete(crypto);
    }
  };
  return (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-xl transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="text-xl font-bold text-gray-900">{crypto.symbol}</h3>
          <p className="text-sm text-gray-600">{crypto.name}</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onToggleWatchlist(crypto)}
            className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
              crypto.in_watchlist
                ? 'bg-yellow-500 text-white hover:bg-yellow-600'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {crypto.in_watchlist ? '★' : '☆'}
          </button>
          <button
            onClick={handleDelete}
            className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm"
            title="Eliminar criptomoneda"
          >
            🗑️
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <div>
          <p className="text-2xl font-bold text-gray-900">{formatPrice(crypto.price)}</p>
          <p className={`text-sm font-medium ${getPercentageColor(crypto.change_24h)}`}>
            {formatPercentage(crypto.change_24h)} (24h)
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 text-sm">
          <div>
            <p className="text-gray-500">Volume (24h)</p>
            <p className="font-semibold">{formatVolume(crypto.volume_24h)}</p>
          </div>
          <div>
            <p className="text-gray-500">Market Cap</p>
            <p className="font-semibold">{formatVolume(crypto.market_cap)}</p>
          </div>
        </div>

        <button
          onClick={() => onViewChart(crypto)}
          className="w-full mt-3 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          📈 Ver Gráfico
        </button>
      </div>
    </div>
  );
};
