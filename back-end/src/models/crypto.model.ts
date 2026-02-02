import pool from '../config/database';
import { Cryptocurrency, PriceHistory, CryptoWithPrice } from '../types/crypto.types';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

export class CryptoModel {
  
  static async getAllCryptos(): Promise<Cryptocurrency[]> {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM cryptocurrencies ORDER BY created_at DESC'
    );
    return rows as Cryptocurrency[];
  }

  static async getCryptoBySymbol(symbol: string): Promise<Cryptocurrency | null> {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM cryptocurrencies WHERE symbol = ?',
      [symbol]
    );
    return rows.length > 0 ? rows[0] as Cryptocurrency : null;
  }

  static async addCrypto(symbol: string, name: string, cmc_id: number): Promise<number> {
    const [result] = await pool.query<ResultSetHeader>(
      'INSERT INTO cryptocurrencies (symbol, name, cmc_id) VALUES (?, ?, ?)',
      [symbol, name, cmc_id]
    );
    return result.insertId;
  }

  static async addPriceHistory(
    crypto_id: number,
    price: number,
    change_24h: number,
    volume_24h: number,
    market_cap: number
  ): Promise<void> {
    await pool.query(
      'INSERT INTO price_history (crypto_id, price, change_24h, volume_24h, market_cap) VALUES (?, ?, ?, ?, ?)',
      [crypto_id, price, change_24h, volume_24h, market_cap]
    );
  }

  static async getWatchlist(): Promise<number[]> {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT crypto_id FROM watchlist'
    );
    return rows.map((row: any) => row.crypto_id);
  }

  static async addToWatchlist(crypto_id: number): Promise<void> {
    await pool.query(
      'INSERT IGNORE INTO watchlist (crypto_id) VALUES (?)',
      [crypto_id]
    );
  }

  static async removeFromWatchlist(crypto_id: number): Promise<void> {
    await pool.query(
      'DELETE FROM watchlist WHERE crypto_id = ?',
      [crypto_id]
    );
  }

  static async getPriceHistory(crypto_id: number, hours: number = 24): Promise<PriceHistory[]> {
    const [rows] = await pool.query<RowDataPacket[]>(
      `SELECT * FROM price_history 
       WHERE crypto_id = ? 
       AND recorded_at >= DATE_SUB(NOW(), INTERVAL ? HOUR)
       ORDER BY recorded_at ASC`,
      [crypto_id, hours]
    );
    return rows as PriceHistory[];
  }
  

  static async deleteCrypto(crypto_id: number): Promise<void> {
  const connection = await pool.getConnection();
  
  try {
    
    await connection.beginTransaction();
    
    
    await connection.query('DELETE FROM price_history WHERE crypto_id = ?', [crypto_id]);
    
    
    await connection.query('DELETE FROM watchlist WHERE crypto_id = ?', [crypto_id]);
    
    
    await connection.query('DELETE FROM cryptocurrencies WHERE id = ?', [crypto_id]);
    
    
    await connection.commit();
  } catch (error) {
    
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

  
}
