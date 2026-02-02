import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const CMC_API_KEY = process.env.CMC_API_KEY;
const CMC_BASE_URL = 'https://pro-api.coinmarketcap.com/v1';

export class CoinMarketCapService {
  
  static async getLatestQuotes(symbols: string[]): Promise<any> {
    try {
      const response = await axios.get(`${CMC_BASE_URL}/cryptocurrency/quotes/latest`, {
        headers: {
          'X-CMC_PRO_API_KEY': CMC_API_KEY,
        },
        params: {
          symbol: symbols.join(','),
          convert: 'USD'
        }
      });
      
      return response.data;
    } catch (error: any) {
      console.error('Error fetching CMC data:', error.response?.data || error.message);
      throw error;
    }
  }

  static async searchCrypto(query: string): Promise<any> {
    try {
      const response = await axios.get(`${CMC_BASE_URL}/cryptocurrency/map`, {
        headers: {
          'X-CMC_PRO_API_KEY': CMC_API_KEY,
        },
        params: {
          symbol: query.toUpperCase(),
          limit: 10
        }
      });
      
      return response.data;
    } catch (error: any) {
      console.error('Error searching crypto:', error.response?.data || error.message);
      throw error;
    }
  }
}
