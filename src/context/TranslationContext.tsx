import React, { createContext, useContext, useState, useEffect } from 'react';
import { TranslationRecord } from '../types';
import { StorageService } from '../services/storageService';

interface TranslationContextType {
  history: TranslationRecord[];
  addTranslation: (record: Omit<TranslationRecord, 'id' | 'timestamp' | 'isFavorite'>) => TranslationRecord;
  toggleFavorite: (id: string) => void;
  deleteItem: (id: string) => void;
  clearHistory: () => void;
}

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

export const TranslationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [history, setHistory] = useState<TranslationRecord[]>([]);

  useEffect(() => {
    setHistory(StorageService.getHistory());
  }, []);

  const addTranslation = (record: Omit<TranslationRecord, 'id' | 'timestamp' | 'isFavorite'>) => {
    const saved = StorageService.saveTranslation(record);
    setHistory(prev => [saved, ...prev.filter(i => i.id !== saved.id)]);
    return saved;
  };

  const toggleFavorite = (id: string) => {
    const updated = StorageService.toggleFavorite(id);
    setHistory(updated);
  };

  const deleteItem = (id: string) => {
    const updated = StorageService.deleteHistoryItem(id);
    setHistory(updated);
  };

  const clearHistory = () => {
    StorageService.clearHistory();
    setHistory([]);
  };

  return (
    <TranslationContext.Provider value={{ history, addTranslation, toggleFavorite, deleteItem, clearHistory }}>
      {children}
    </TranslationContext.Provider>
  );
};

export const useTranslation = (): TranslationContextType => {
  const context = useContext(TranslationContext);
  if (!context) {
    throw new Error('useTranslation must be used within a TranslationProvider');
  }
  return context;
};
