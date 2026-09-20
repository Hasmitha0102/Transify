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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="border-b border-[#E4D9CE] dark:border-[#594238] pb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2B2521] dark:text-[#F8F2EB] flex items-center gap-3">
            <History className="w-7 h-7 text-[#8F573F] dark:text-[#C58D70]" />
            {getUIString(lang, 'lblHistoryTitle')}
          </h1>
          <p className="text-xs text-[#756B63] dark:text-[#D6C6BA] mt-1">
            Review, filter, search, bookmark, and export past translations stored in MongoDB.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={handleExportJson}
            className="px-4 py-2.5 rounded-xl bg-[#FFFFFF] border border-[#D8C8BC] text-[#3A2A24] hover:bg-[#F5F1EA] dark:bg-[#2D221E] dark:border-[#594238] dark:text-[#F8F2EB] dark:hover:bg-[#382A24] text-xs font-semibold flex items-center space-x-1.5 shadow-sm transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-[#8F573F] dark:text-[#C58D70]" />
            <span>Export JSON</span>
          </button>

          {history.length > 0 && (
            <button
              onClick={() => {
                clearHistory();
                addToast('Translation history cleared.', 'info');
              }}
              className="px-4 py-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-xs font-semibold hover:bg-rose-500/20 transition-colors cursor-pointer"
            >
              {getUIString(lang, 'lblClearHistory')}
            </button>
          )}
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#FFFFFF] dark:bg-[#2D221E] p-4 rounded-2xl border border-[#E4D9CE] dark:border-[#594238] shadow-[0_4px_16px_rgba(80,55,40,0.04)]">
        <div className="relative w-full sm:w-96">
          <Search className="w-4 h-4 text-[#756B63] dark:text-[#D6C6BA] absolute left-3.5 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={getUIString(lang, 'lblSearchHistory')}
            className="w-full pl-10 pr-4 py-2.5 bg-[#FAF8F4] border border-[#E4D9CE] text-[#2B2521] dark:bg-[#211A17] dark:border-[#594238] dark:text-[#F8F2EB] rounded-xl text-xs placeholder-[#8A7D73] focus:outline-none focus:border-[#8F573F]"
          />
        </div>

        <div className="flex items-center space-x-3 w-full sm:w-auto justify-end">
          <button
            onClick={() => setOnlyFavorites(!onlyFavorites)}
            className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold border flex items-center space-x-1.5 transition-colors cursor-pointer ${
              onlyFavorites
                ? 'bg-[#F2E5DC] border-[#8F573F] text-[#8F573F] dark:bg-[#382A24] dark:border-[#C58D70] dark:text-[#D6C6BA]'
                : 'bg-[#FAF8F4] border-[#E4D9CE] text-[#756B63] dark:bg-[#211A17] dark:border-[#594238] dark:text-[#D6C6BA]'
            }`}
          >
            <Star className={`w-3.5 h-3.5 ${onlyFavorites ? 'fill-[#C58D70] text-[#C58D70]' : ''}`} />
            <span>Favorites Only</span>
          </button>

          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="bg-[#FAF8F4] border border-[#E4D9CE] text-[#2B2521] dark:bg-[#211A17] dark:text-[#F8F2EB] dark:border-[#594238] text-xs rounded-xl px-3.5 py-2.5 focus:outline-none"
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
        <div className="p-12 text-center bg-[#FFFFFF] dark:bg-[#2D221E] rounded-2xl border border-[#E4D9CE] dark:border-[#594238] text-[#756B63] dark:text-[#D6C6BA] text-xs shadow-sm">
          {getUIString(lang, 'lblNoHistory')}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredHistory.map((item) => (
            <div
              key={item.id}
              className="p-6 rounded-2xl bg-[#FFFFFF] border border-[#E4D9CE] hover:border-[#8F573F] dark:bg-[#2D221E] dark:border-[#594238] dark:hover:border-[#C58D70] transition-all space-y-4 shadow-[0_4px_16px_rgba(80,55,40,0.04)] hover:shadow-[0_8px_24px_rgba(80,55,40,0.08)]"
            >
              <div className="flex items-center justify-between border-b border-[#E4D9CE] dark:border-[#594238] pb-3 text-xs text-[#756B63] dark:text-[#D6C6BA]">
                <div className="flex items-center space-x-2">
                  <span className="font-mono text-[#8F573F] dark:text-[#C58D70] font-bold uppercase tracking-wide">
                    {item.sourceLang} → {item.targetLang}
                  </span>
                  <span>•</span>
                  <span className="capitalize px-2.5 py-0.5 rounded-lg bg-[#F2E5DC] text-[#3A2A24] border border-[#E4D9CE] dark:bg-[#382A24] dark:text-[#F8F2EB] dark:border-[#594238] text-[10px] font-semibold">
                    {item.category}
                  </span>
                  <span>•</span>
                  <span className="text-[10px] text-[#756B63] dark:text-[#D6C6BA]">{formatDate(item.timestamp)}</span>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => toggleFavorite(item.id)}
                    className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                      item.isFavorite
                        ? 'bg-[#F2E5DC] border-[#8F573F] text-[#8F573F] dark:bg-[#382A24] dark:border-[#C58D70] dark:text-[#D6C6BA]'
                        : 'text-[#756B63] hover:text-[#2B2521] dark:text-[#D6C6BA] dark:hover:text-[#F8F2EB] border-transparent'
                    }`}
                    title={item.isFavorite ? 'Unbookmark' : 'Bookmark'}
                  >
                    <Star className={`w-4 h-4 ${item.isFavorite ? 'fill-[#C58D70] text-[#C58D70]' : ''}`} />
                  </button>

                  <button
                    onClick={() => deleteItem(item.id)}
                    className="p-1.5 rounded-lg text-[#756B63] hover:text-rose-600 dark:text-[#D6C6BA] dark:hover:text-rose-400 transition-colors cursor-pointer"
                    title="Delete item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                {/* Original Content */}
                <div className="p-4 rounded-xl bg-[#FAF8F4] border border-[#E4D9CE] text-[#2B2521] dark:bg-[#211A17] dark:border-[#594238] dark:text-[#F8F2EB] space-y-2">
                  <span className="text-[10px] text-[#756B63] dark:text-[#D6C6BA] font-bold uppercase tracking-wider block">
                    Original ({item.sourceLang})
                  </span>
                  <p className="font-normal text-[#2B2521] dark:text-[#F8F2EB] leading-relaxed whitespace-pre-wrap font-sans">
                    {item.sourceText}
                  </p>
                </div>

                {/* Translated Content - STRICTLY DARK COFFEE IN LIGHT MODE */}
                <div className="p-4 rounded-xl bg-[#F5F1EA] border border-[#E4D9CE] text-[#2B2521] dark:bg-[#211A17] dark:border-[#594238] dark:text-[#F8F2EB] space-y-2 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] text-[#8F573F] dark:text-[#C58D70] font-bold uppercase tracking-wider block">
                      Translation ({item.targetLang})
                    </span>
                    <p className="font-semibold text-[#2B2521] dark:text-[#F8F2EB] leading-relaxed whitespace-pre-wrap font-sans text-xs">
                      {item.translatedText}
                    </p>
                  </div>
                  <div className="flex justify-end space-x-2 pt-2 border-t border-[#E4D9CE] dark:border-[#594238]">
                    <button
                      onClick={async () => {
                        const res = await SpeechService.speak(item.translatedText, item.targetLang);
                        if (!res.success) {
                          addToast(res.message, 'warning');
                        } else {
                          addToast(res.message, 'info');
                        }
                      }}
                      className="p-1.5 rounded-lg text-[#756B63] hover:text-[#2B2521] hover:bg-[#F2E5DC] dark:text-[#D6C6BA] dark:hover:text-[#F8F2EB] dark:hover:bg-[#382A24] transition-colors cursor-pointer"
                      title="Play Audio"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={async () => {
                        await copyToClipboard(item.translatedText);
                        addToast('Translation copied to clipboard!', 'success');
                      }}
                      className="p-1.5 rounded-lg text-[#756B63] hover:text-[#2B2521] hover:bg-[#F2E5DC] dark:text-[#D6C6BA] dark:hover:text-[#F8F2EB] dark:hover:bg-[#382A24] transition-colors cursor-pointer"
                      title="Copy Translation"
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
