import { Router } from 'express';
import {
  getHistory,
  createHistoryItem,
  toggleFavoriteItem,
  deleteHistoryItem,
  clearHistory
} from '../controllers/historyController';

const router = Router();

router.get('/', getHistory);
router.post('/', createHistoryItem);
router.patch('/:id/favorite', toggleFavoriteItem);
router.delete('/:id', deleteHistoryItem);
router.delete('/', clearHistory);

export default router;
