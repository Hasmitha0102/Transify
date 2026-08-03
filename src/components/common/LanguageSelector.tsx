import React, { useState } from 'react';
import { SUPPORTED_LANGUAGES } from '../../utils/languages';
import { Search, ChevronDown, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface LanguageSelectorProps {
  selectedCode: string;
  onSelect: (code: string) => void;
  allowAuto?: boolean;
  label?: string;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  selectedCode,
  onSelect,
  allowAuto = false,
  label = 'Select Language'
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');

  const languages = SUPPORTED_LANGUAGES.filter(lang => allowAuto || lang.code !== 'auto');

  const filtered = languages.filter(
    lang =>
      lang.name.toLowerCase().includes(search.toLowerCase()) ||
      lang.nativeName.toLowerCase().includes(search.toLowerCase())
  );

  const currentLang = SUPPORTED_LANGUAGES.find(l => l.code === selectedCode) || languages[0];

  return (
    <div className="relative">
      {label && <span className="block text-[10px] uppercase font-bold text-slate-400 mb-1 tracking-wider">{label}</span>}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 text-slate-200 text-xs font-semibold transition-all"
      >
        <div className="flex items-center space-x-2 truncate">
          <span className="text-base">{currentLang.flag}</span>
          <span className="truncate">{currentLang.name}</span>
          <span className="text-[10px] text-slate-500 font-normal">({currentLang.nativeName})</span>
        </div>
        <ChevronDown className="w-3.5 h-3.5 text-slate-400 ml-1 flex-shrink-0" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            className="absolute left-0 right-0 mt-1 z-50 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl overflow-hidden max-h-64 flex flex-col"
          >
            {/* Search Input */}
            <div className="p-2 border-b border-slate-800 bg-slate-950/50">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-2.5" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search languages..."
                  className="w-full pl-8 pr-3 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            {/* List */}
            <div className="overflow-y-auto p-1 space-y-0.5 max-h-48">
              {filtered.map(lang => (
                <button
                  key={lang.code}
                  onClick={() => {
                    onSelect(lang.code);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs text-left transition-colors ${
                    selectedCode === lang.code
                      ? 'bg-indigo-600/20 text-indigo-400 font-bold'
                      : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <span>{lang.flag}</span>
                    <span>{lang.name}</span>
                    <span className="text-[10px] text-slate-500 font-normal">({lang.nativeName})</span>
                  </div>
                  {selectedCode === lang.code && <Check className="w-3.5 h-3.5 text-indigo-400" />}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
