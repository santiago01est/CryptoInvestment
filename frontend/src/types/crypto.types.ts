export interface Cryptocurrency {
  id: number;
  symbol: string;
  name: string;
  cmc_id: number;
  price: number;
  change_24h: number;
  volume_24h: number;
  market_cap: number;
  in_watchlist: boolean;
}

export interface PriceHistory {
  id: number;
  crypto_id: number;
  price: number;
  change_24h: number;
  volume_24h: number;
  market_cap: number;
  recorded_at: string;
}

export interface ChartDataPoint {
  timestamp: string;
  price: number;
  volume: number;
}
