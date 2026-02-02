import { Router } from 'express';
import { CryptoController } from '../controllers/crypto.controller';

const router = Router();

router.post('/add', CryptoController.addCrypto);
router.delete('/delete/:crypto_id', CryptoController.deleteCrypto);
router.get('/watchlist', CryptoController.getWatchlistWithPrices);
router.post('/watchlist', CryptoController.addToWatchlist);
router.delete('/watchlist/:crypto_id', CryptoController.removeFromWatchlist);
router.get('/history/:crypto_id', CryptoController.getPriceHistory);
router.get('/search', CryptoController.searchCrypto);

export default router;
