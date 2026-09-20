import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Check, Sparkles } from 'lucide-react';
import { SUPPORTED_LANGUAGES } from '../../utils/languages';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export const FirstLoginLanguageModal: React.FC = () => {
  const { user, updateUser } = useAuth();
  const { addToast } = useToast();
  const [search, setSearch] = useState('');
  const [selectedCode, setSelectedCode] = useState(user?.preferredLanguage || 'es');
  const [isSaving, setIsSaving] = useState(false);

  if (!user || user.isFirstLogin === false) {
    return null;
  }

  const filteredLanguages = SUPPORTED_LANGUAGES.filter(
    (lang) =>
      lang.code !== 'auto' &&
      (lang.name.toLowerCase().includes(search.toLowerCase()) ||
        lang.nativeName.toLowerCase().includes(search.toLowerCase()))
  );

  const handleSavePreference = async () => {
    setIsSaving(true);
    try {
      try {
        const apiBase = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
        await fetch(`${apiBase}/auth/first-login-language`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ userId: user.id, preferredLanguage: selectedCode })
        });
      } catch {
        // Fallback
      }

      updateUser({
        preferredLanguage: selectedCode,
        isFirstLogin: false
      });

      const selectedLang = SUPPORTED_LANGUAGES.find(l => l.code === selectedCode);
      addToast(`Preferred language set to ${selectedLang?.name || selectedCode.toUpperCase()}!`, 'success');
    } catch {
      addToast('Failed to save preferred language', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="max-w-2xl w-full p-8 rounded-3xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] shadow-[0_16px_48px_rgba(80,55,40,0.14)] space-y-6 max-h-[85vh] flex flex-col justify-between"
        >
          {/* Header */}
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#8F573F] to-[#C58D70] flex items-center justify-center mx-auto shadow-md shadow-[#8F573F]/20">
              <Sparkles className="w-7 h-7 text-white" />
            </div>
            <h2 className="text-2xl font-extrabold text-[#2B2521] dark:text-[#F8F2EB]">Choose Your Preferred Application Language</h2>
            <p className="text-xs text-[#756B63] dark:text-[#D6C6BA]">
              Welcome, <span className="text-[#8F573F] dark:text-[#C58D70] font-bold">{user.name}</span>! Select your default target language for neural translations across Translify.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-[#756B63] dark:text-[#D6C6BA] absolute left-3.5 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search 50+ languages..."
              className="w-full pl-10 pr-4 py-2.5 bg-[#FAF8F4] dark:bg-[#211A17] border border-[#E4D9CE] dark:border-[#594238] rounded-xl text-xs text-[#2B2521] dark:text-[#F8F2EB] placeholder-[#8A7D73] focus:outline-none focus:border-[#8F573F]"
            />
          </div>

          {/* Languages Grid */}
          <div className="overflow-y-auto max-h-64 grid grid-cols-2 sm:grid-cols-3 gap-2.5 pr-1">
            {filteredLanguages.map((lang) => {
              const isSelected = selectedCode === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setSelectedCode(lang.code)}
                  className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#F2E5DC] border-[#8F573F] text-[#8F573F] dark:bg-[#382A24] dark:border-[#C58D70] dark:text-[#F8F2EB] shadow-sm'
                      : 'bg-[#FFFFFF] border-[#E4D9CE] text-[#2B2521] dark:bg-[#2D221E] dark:border-[#594238] dark:text-[#F8F2EB] hover:border-[#8F573F]'
                  }`}
                >
                  <div className="flex items-center space-x-2.5 truncate">
                    <span className="text-xl">{lang.flag}</span>
                    <div className="truncate">
                      <p className="text-xs font-bold truncate">{lang.name}</p>
                      <p className="text-[10px] text-[#756B63] dark:text-[#D6C6BA] truncate">{lang.nativeName}</p>
                    </div>
                  </div>
                  {isSelected && <Check className="w-4 h-4 text-[#8F573F] dark:text-[#C58D70] shrink-0 ml-1" />}
                </button>
              );
            })}
          </div>

          {/* Footer Save CTA */}
          <div className="pt-4 border-t border-[#E4D9CE] dark:border-[#594238] flex justify-end">
            <button
              onClick={handleSavePreference}
              disabled={isSaving}
              className="px-8 py-3 rounded-xl bg-[#8F573F] hover:bg-[#7A4935] text-white font-bold text-xs shadow-md shadow-[#8F573F]/20 transition-all cursor-pointer"
            >
              {isSaving ? 'Saving Preference...' : 'Save & Continue to Translify'}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
