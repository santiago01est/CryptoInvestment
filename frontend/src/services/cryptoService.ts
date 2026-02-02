import axios from 'axios';
import type { Cryptocurrency, PriceHistory } from '../types/crypto.types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const cryptoService = {
  async getWatchlist(): Promise<Cryptocurrency[]> {
    const response = await api.get('/crypto/watchlist');
    return response.data.data;
  },

  async addToWatchlist(crypto_id: number): Promise<void> {
    await api.post('/crypto/watchlist', { crypto_id });
  },

  async removeFromWatchlist(crypto_id: number): Promise<void> {
    await api.delete(`/crypto/watchlist/${crypto_id}`);
  },

  async getPriceHistory(crypto_id: number, hours: number = 24): Promise<PriceHistory[]> {
    const response = await api.get(`/crypto/history/${crypto_id}`, {
      params: { hours }
    });
    return response.data.data;
  },

async searchCrypto(query: string): Promise<any> {
  const response = await api.get('/crypto/search', {
    params: { query }
  });
  return response.data.data;
},

async addCrypto(symbol: string, name: string, cmc_id: number): Promise<void> {
  await api.post('/crypto/add', { symbol, name, cmc_id });
},

async deleteCrypto(crypto_id: number): Promise<void> {
  await api.delete(`/crypto/delete/${crypto_id}`);
},
};
