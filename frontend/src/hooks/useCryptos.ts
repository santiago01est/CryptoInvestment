import { useState, useEffect, useCallback } from 'react';
import type { Cryptocurrency } from '../types/crypto.types';
import { cryptoService } from '../services/cryptoService';

export const useCryptos = () => {
  const [cryptos, setCryptos] = useState<Cryptocurrency[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());

  const fetchCryptos = useCallback(async () => {
    try {
      setError(null);
      const data = await cryptoService.getWatchlist();
      setCryptos(data);
      setLastUpdate(new Date());
    } catch (err: any) {
      setError(err.message || 'Error fetching cryptocurrencies');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCryptos();

    // Auto-refresh cada 60 segundos
    const intervalId = setInterval(() => {
      //console.log('Auto-refresh ejecutándose...');
      fetchCryptos();
    }, 60000);

    return () => clearInterval(intervalId);
  }, [fetchCryptos]);

  const toggleWatchlist = async (crypto: Cryptocurrency) => {
    try {
      if (crypto.in_watchlist) {
        await cryptoService.removeFromWatchlist(crypto.id);
      } else {
        await cryptoService.addToWatchlist(crypto.id);
      }
      await fetchCryptos()
    } catch (err: any) {
      setError(err.message);
    }
  };

  return {
    cryptos,
    loading,
    error,
    lastUpdate,
    toggleWatchlist,
    refreshCryptos: fetchCryptos
  };
};
