import { TranslationRecord, UserProfile } from '../types';

const STORAGE_KEYS = {
  HISTORY: 'translify_history',
  SETTINGS: 'translify_settings',
  USER: 'translify_user',
};

export class StorageService {
  static getHistory(): TranslationRecord[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.HISTORY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  static saveTranslation(record: Omit<TranslationRecord, 'id' | 'timestamp' | 'isFavorite'>): TranslationRecord {
    const history = this.getHistory();
    const newRecord: TranslationRecord = {
      ...record,
      id: 'tr_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
      timestamp: new Date().toISOString(),
      isFavorite: false,
    };

    const updated = [newRecord, ...history];
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(updated.slice(0, 100)));
    return newRecord;
  }

  static toggleFavorite(id: string): TranslationRecord[] {
    const history = this.getHistory();
    const updated = history.map(item => {
      if (item.id === id) {
        return { ...item, isFavorite: !item.isFavorite };
      }
      return item;
    });
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(updated));
    return updated;
  }

  static deleteHistoryItem(id: string): TranslationRecord[] {
    const history = this.getHistory();
    const updated = history.filter(item => item.id !== id);
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(updated));
    return updated;
  }

  static clearHistory(): void {
    localStorage.removeItem(STORAGE_KEYS.HISTORY);
  }

  static getUserProfile(): UserProfile | null {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.USER);
      if (data) return JSON.parse(data);
    } catch {
      // Return null when no user is logged in
    }
    return null;
  }
}
