export interface Cryptocurrency {
  id: number;
  symbol: string;
  name: string;
  cmc_id: number;
  created_at: Date;
}

export interface PriceData {
  price: number;
  change_24h: number;
  volume_24h: number;
  market_cap: number;
}

export interface PriceHistory {
  id: number;
  crypto_id: number;
  price: number;
  change_24h: number;
  volume_24h: number;
  market_cap: number;
  recorded_at: Date;
}

export interface CryptoWithPrice extends Cryptocurrency, PriceData {
  in_watchlist?: boolean;
}

export interface HistoricalData {
  timestamp: Date;
  price: number;
  volume: number;
}
