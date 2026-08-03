import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Search, Check, Sparkles } from 'lucide-react';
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
      // Save via API if backend available
      try {
        await fetch('http://localhost:5000/api/auth/first-login-language', {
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
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="max-w-2xl w-full p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl space-y-6 max-h-[85vh] flex flex-col justify-between"
        >
          {/* Header */}
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center mx-auto shadow-xl shadow-indigo-500/30">
              <Sparkles className="w-7 h-7 text-white" />
            </div>
            <h2 className="text-2xl font-extrabold text-white">Choose Your Preferred Application Language</h2>
            <p className="text-xs text-slate-400">
              Welcome, <span className="text-indigo-400 font-bold">{user.name}</span>! Select your default target language for neural translations across Translify.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search 50+ languages..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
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
                  className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all ${
                    isSelected
                      ? 'bg-indigo-600/20 border-indigo-500 text-indigo-200 shadow-md'
                      : 'bg-slate-950 border-slate-800/80 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center space-x-2.5 truncate">
                    <span className="text-xl">{lang.flag}</span>
                    <div className="truncate">
                      <p className="text-xs font-bold truncate">{lang.name}</p>
                      <p className="text-[10px] text-slate-400 truncate">{lang.nativeName}</p>
                    </div>
                  </div>
                  {isSelected && <Check className="w-4 h-4 text-indigo-400 shrink-0 ml-1" />}
                </button>
              );
            })}
          </div>

          {/* Footer Save CTA */}
          <div className="pt-4 border-t border-slate-800 flex justify-end">
            <button
              onClick={handleSavePreference}
              disabled={isSaving}
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 hover:opacity-95 transition-all"
            >
              {isSaving ? 'Saving Preference...' : 'Save & Continue to Translify'}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
