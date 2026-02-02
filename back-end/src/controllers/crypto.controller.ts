import { Request, Response } from 'express';
import { CryptoModel } from '../models/crypto.model';
import { CoinMarketCapService } from '../services/coinmarketcap.service';
import { CryptoWithPrice } from '../types/crypto.types';

export class CryptoController {
  
  static async getWatchlistWithPrices(req: Request, res: Response): Promise<void> {
    try {
      const cryptos = await CryptoModel.getAllCryptos();
      const watchlistIds = await CryptoModel.getWatchlist();
      
      if (cryptos.length === 0) {
        res.json({ success: true, data: [] });
        return;
      }

      const symbols = cryptos.map(c => c.symbol);
      const cmcData = await CoinMarketCapService.getLatestQuotes(symbols);
      
      const result: CryptoWithPrice[] = cryptos.map(crypto => {
        const quote = cmcData.data[crypto.symbol]?.quote?.USD;
        
        return {
          ...crypto,
          price: quote?.price || 0,
          change_24h: quote?.percent_change_24h || 0,
          volume_24h: quote?.volume_24h || 0,
          market_cap: quote?.market_cap || 0,
          in_watchlist: watchlistIds.includes(crypto.id)
        };
      });

      // Guardar en historial
      for (const crypto of result) {
        if (crypto.price > 0) {
          await CryptoModel.addPriceHistory(
            crypto.id,
            crypto.price,
            crypto.change_24h,
            crypto.volume_24h,
            crypto.market_cap
          );
        }
      }

      res.json({ success: true, data: result });
    } catch (error: any) {
      console.error('Error in getWatchlistWithPrices:', error);
      res.status(500).json({ 
        success: false, 
        message: 'Error fetching crypto data',
        error: error.message 
      });
    }
  }

  static async addToWatchlist(req: Request, res: Response): Promise<void> {
    try {
      const { crypto_id } = req.body;
      
      if (!crypto_id) {
        res.status(400).json({ success: false, message: 'crypto_id is required' });
        return;
      }

      await CryptoModel.addToWatchlist(crypto_id);
      res.json({ success: true, message: 'Added to watchlist' });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async removeFromWatchlist(req: Request, res: Response): Promise<void> {
    try {
      const { crypto_id } = req.params;
      
      await CryptoModel.removeFromWatchlist(parseInt(crypto_id as string));
      res.json({ success: true, message: 'Removed from watchlist' });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getPriceHistory(req: Request, res: Response): Promise<void> {
    try {
      const { crypto_id } = req.params;
      const { hours = 24 } = req.query;
      
      const history = await CryptoModel.getPriceHistory(
        parseInt(crypto_id as string),
        parseInt(hours as string)
      );
      
      res.json({ success: true, data: history });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async searchCrypto(req: Request, res: Response): Promise<void> {
    try {
      const { query } = req.query;
      
      if (!query) {
        res.status(400).json({ success: false, message: 'query parameter required' });
        return;
      }

      const result = await CoinMarketCapService.searchCrypto(query as string);
      res.json({ success: true, data: result.data });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async addCrypto(req: Request, res: Response): Promise<void> {
  try {
    const { symbol, name, cmc_id } = req.body;
    
    if (!symbol || !name || !cmc_id) {
      res.status(400).json({ 
        success: false, 
        message: 'symbol, name, and cmc_id are required' 
      });
      return;
    }


    const existing = await CryptoModel.getCryptoBySymbol(symbol);
    if (existing) {
      res.status(409).json({ 
        success: false, 
        message: 'Cryptocurrency already exists' 
      });
      return;
    }

    const crypto_id = await CryptoModel.addCrypto(symbol, name, cmc_id);
    res.json({ 
      success: true, 
      message: 'Cryptocurrency added successfully',
      data: { id: crypto_id, symbol, name, cmc_id }
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
}

static async deleteCrypto(req: Request, res: Response): Promise<void> {
  try {
    const { crypto_id } = req.params;
    
    await CryptoModel.deleteCrypto(parseInt(crypto_id as string));
    
    res.json({ 
      success: true, 
      message: 'Cryptocurrency and all its history deleted successfully' 
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
}


}
