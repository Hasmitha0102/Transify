import React, { useState } from 'react';
import { History, Search, Star, Trash2, Download, Copy, Volume2 } from 'lucide-react';
import { useTranslation } from '../context/TranslationContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { formatDate, downloadFile, copyToClipboard } from '../utils/formatters';
import { SpeechService } from '../services/speechService';
import { getUIString } from '../utils/uiTranslations';

export const HistoryPage: React.FC = () => {
  const { history, toggleFavorite, deleteItem, clearHistory } = useTranslation();
  const { user } = useAuth();
  const lang = user?.preferredLanguage;

  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const { addToast } = useToast();

  const filteredHistory = history.filter(item => {
    const matchesSearch =
      item.sourceText.toLowerCase().includes(search.toLowerCase()) ||
      item.translatedText.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = filterCategory === 'all' || item.category === filterCategory;
    const matchesFav = !onlyFavorites || item.isFavorite;
    return matchesSearch && matchesCategory && matchesFav;
  });

  const handleExportJson = () => {
    downloadFile(JSON.stringify(history, null, 2), 'translify_history.json', 'application/json');
    addToast('History exported as JSON!', 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="border-b border-slate-800 pb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-3">
            <History className="w-7 h-7 text-indigo-400" />
            {getUIString(lang, 'lblHistoryTitle')}
          </h1>
          <p className="text-xs text-slate-400 mt-1">Review, filter, search, bookmark, and export past translations stored in MongoDB.</p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={handleExportJson}
            className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 text-xs font-semibold hover:border-indigo-500/40 flex items-center space-x-1.5"
          >
            <Download className="w-3.5 h-3.5 text-indigo-400" />
            <span>Export JSON</span>
          </button>

          {history.length > 0 && (
            <button
              onClick={() => {
                clearHistory();
                addToast('Translation history cleared.', 'info');
              }}
              className="px-4 py-2 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-semibold hover:bg-rose-500/20"
            >
              {getUIString(lang, 'lblClearHistory')}
            </button>
          )}
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-900 p-4 rounded-2xl border border-slate-800">
        <div className="relative w-full sm:w-96">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={getUIString(lang, 'lblSearchHistory')}
            className="w-full pl-9 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex items-center space-x-3 w-full sm:w-auto justify-end">
          <button
            onClick={() => setOnlyFavorites(!onlyFavorites)}
            className={`px-3 py-2 rounded-xl text-xs font-semibold border flex items-center space-x-1.5 ${
              onlyFavorites ? 'bg-amber-500/20 border-amber-500/40 text-amber-400' : 'bg-slate-950 border-slate-800 text-slate-400'
            }`}
          >
            <Star className={`w-3.5 h-3.5 ${onlyFavorites ? 'fill-amber-400' : ''}`} />
            <span>Favorites Only</span>
          </button>

          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="bg-slate-950 text-xs text-slate-300 rounded-xl px-3 py-2 border border-slate-800 focus:outline-none"
          >
            <option value="all">{getUIString(lang, 'lblFilterCategory')}</option>
            <option value="text">Text</option>
            <option value="image">Image OCR</option>
            <option value="voice">Voice</option>
          </select>
        </div>
      </div>

      {/* History Items Grid */}
      {filteredHistory.length === 0 ? (
        <div className="p-12 text-center bg-slate-900/40 rounded-3xl border border-slate-800 text-slate-500 text-xs">
          {getUIString(lang, 'lblNoHistory')}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredHistory.map((item) => (
            <div key={item.id} className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2.5 text-xs text-slate-400">
                <div className="flex items-center space-x-2">
                  <span className="font-mono text-indigo-400 font-bold uppercase">{item.sourceLang} → {item.targetLang}</span>
                  <span>•</span>
                  <span className="capitalize px-2 py-0.5 rounded bg-slate-800 text-[10px] text-slate-300">{item.category}</span>
                  <span>•</span>
                  <span className="text-[10px] text-slate-500">{formatDate(item.timestamp)}</span>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => toggleFavorite(item.id)}
                    className={`p-1.5 rounded-lg border ${
                      item.isFavorite ? 'bg-amber-500/20 border-amber-500/40 text-amber-400' : 'text-slate-500 hover:text-slate-300 border-transparent'
                    }`}
                  >
                    <Star className={`w-4 h-4 ${item.isFavorite ? 'fill-amber-400' : ''}`} />
                  </button>

                  <button
                    onClick={() => deleteItem(item.id)}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80 text-slate-300 space-y-1">
                  <span className="text-[10px] text-slate-500 font-bold uppercase block">Original ({item.sourceLang})</span>
                  <p>{item.sourceText}</p>
                </div>

                <div className="p-3 rounded-xl bg-indigo-950/20 border border-indigo-500/30 text-indigo-200 space-y-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] text-indigo-400 font-bold uppercase block">Translation ({item.targetLang})</span>
                    <p className="font-medium">{item.translatedText}</p>
                  </div>
                  <div className="flex justify-end space-x-2 pt-2">
                    <button
                      onClick={() => SpeechService.speak(item.translatedText, item.targetLang)}
                      className="p-1 text-slate-400 hover:text-white"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => copyToClipboard(item.translatedText)}
                      className="p-1 text-slate-400 hover:text-white"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
