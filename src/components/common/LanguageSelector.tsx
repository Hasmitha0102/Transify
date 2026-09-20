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
      {label && <span className="block text-[10px] uppercase font-bold text-[#756B63] dark:text-[#D6C6BA] mb-1 tracking-wider">{label}</span>}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#D8C8BC] dark:border-[#594238] hover:border-[#8F573F] text-[#2B2521] dark:text-[#F8F2EB] text-xs font-semibold transition-all shadow-[0_2px_8px_rgba(80,55,40,0.04)]"
      >
        <div className="flex items-center space-x-2 truncate">
          <span className="text-base">{currentLang.flag}</span>
          <span className="truncate">{currentLang.name}</span>
          <span className="text-[10px] text-[#756B63] dark:text-[#D6C6BA] font-normal">({currentLang.nativeName})</span>
        </div>
        <ChevronDown className="w-3.5 h-3.5 text-[#5A4C44] dark:text-[#D6C6BA] ml-1 flex-shrink-0" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            className="absolute left-0 right-0 mt-1 z-50 bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] rounded-xl shadow-[0_12px_32px_rgba(80,55,40,0.12)] overflow-hidden max-h-64 flex flex-col"
          >
            {/* Search Input */}
            <div className="p-2 border-b border-[#E4D9CE] dark:border-[#594238] bg-[#F5F1EA] dark:bg-[#382A24]">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#756B63] dark:text-[#D6C6BA] absolute left-2.5 top-2.5" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search languages..."
                  className="w-full pl-8 pr-3 py-1.5 bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] rounded-lg text-xs text-[#2B2521] dark:text-[#F8F2EB] placeholder-[#8A7D73] focus:outline-none focus:border-[#8F573F]"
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
                      ? 'bg-[#F2E5DC] text-[#3A2A24] dark:bg-[#49342B] dark:text-[#F8F2EB] font-bold'
                      : 'text-[#2B2521] dark:text-[#F8F2EB] hover:bg-[#F5F1EA] dark:hover:bg-[#382A24]'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <span>{lang.flag}</span>
                    <span>{lang.name}</span>
                    <span className="text-[10px] text-[#756B63] dark:text-[#D6C6BA] font-normal">({lang.nativeName})</span>
                  </div>
                  {selectedCode === lang.code && <Check className="w-3.5 h-3.5 text-[#8F573F] dark:text-[#C58D70]" />}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
