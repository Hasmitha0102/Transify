import { Request, Response } from 'express';
import History from '../models/History';

let memoryHistory: any[] = [];

export const getHistory = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id || req.query.userId as string;
    const filter = userId ? { userId } : {};

    try {
      const records = await History.find(filter).sort({ createdAt: -1 }).limit(100);
      return res.json(records || []);
    } catch {
      // Memory fallback
      const filteredMem = userId ? memoryHistory.filter(i => i.userId === userId) : memoryHistory;
      return res.json(filteredMem);
    }
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Failed to fetch history' });
  }
};

export const createHistoryItem = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id || req.body.userId;
    const { sourceText, translatedText, sourceLang, targetLang, category = 'text' } = req.body;
    if (!sourceText || !translatedText) {
      return res.status(400).json({ error: 'sourceText and translatedText are required' });
    }

    const newItem = {
      userId,
      sourceText,
      translatedText,
      sourceLang: sourceLang || 'auto',
      targetLang: targetLang || 'es',
      category,
      isFavorite: false,
      createdAt: new Date()
    };

    try {
      const created = await History.create(newItem);
      return res.status(201).json(created);
    } catch {
      const memObj = { ...newItem, id: 'hist_' + Date.now(), timestamp: new Date().toISOString() };
      memoryHistory.unshift(memObj);
      return res.status(201).json(memObj);
    }
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Failed to save history' });
  }
};

export const toggleFavoriteItem = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    try {
      const item = await History.findById(id);
      if (item) {
        item.isFavorite = !item.isFavorite;
        await item.save();
        return res.json(item);
      }
    } catch {
      const memItem = memoryHistory.find(i => i.id === id);
      if (memItem) {
        memItem.isFavorite = !memItem.isFavorite;
        return res.json(memItem);
      }
    }
    return res.status(404).json({ error: 'History item not found' });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Failed to toggle favorite' });
  }
};

export const deleteHistoryItem = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    try {
      await History.findByIdAndDelete(id);
    } catch {
      memoryHistory = memoryHistory.filter(i => i.id !== id);
    }
    return res.json({ success: true, message: 'Item deleted' });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Failed to delete item' });
  }
};

export const clearHistory = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id || req.body.userId;
    try {
      if (userId) {
        await History.deleteMany({ userId });
      } else {
        await History.deleteMany({});
      }
    } catch {
      if (userId) {
        memoryHistory = memoryHistory.filter(i => i.userId !== userId);
      } else {
        memoryHistory = [];
      }
    }
    return res.json({ success: true, message: 'History cleared' });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Failed to clear history' });
  }
};
