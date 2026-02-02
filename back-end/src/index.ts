import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import cryptoRoutes from './routes/crypto.routes';

dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Health check
app.get('/', (req: Request, res: Response) => {
  res.json({
    message: 'CryptoInvestment API',
    version: '1.0.0',
    endpoints: {
      watchlist: '/api/crypto/watchlist',
      history: '/api/crypto/history/:crypto_id',
      search: '/api/crypto/search'
    }
  });
});

// Routes
app.use('/api/crypto', cryptoRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`API ready at http://localhost:${PORT}/api/crypto/watchlist`);
});
