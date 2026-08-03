import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRightLeft,
  Copy,
  Volume2,
  Download,
  Share2,
  Star,
  Sparkles,
  Check,
  RotateCcw,
  Wand2,
  FileText,
  MessageSquare,
  Feather,
  Sliders,
  FileSpreadsheet
} from 'lucide-react';
import { LanguageSelector } from '../components/common/LanguageSelector';
import { ApiService } from '../services/api';
import { SpeechService } from '../services/speechService';
import { useTranslation } from '../context/TranslationContext';
import { useToast } from '../context/ToastContext';
import { countCharacters, countWords, downloadFile, copyToClipboard } from '../utils/formatters';
import { SmartToolType, ToneType } from '../types';

export const TextTranslatorPage: React.FC = () => {
  const [sourceLang, setSourceLang] = useState('auto');
  const [targetLang, setTargetLang] = useState('es');
  const [sourceText, setSourceText] = useState('Welcome to Translify. Transform how you communicate across languages using artificial intelligence.');
  const [translatedText, setTranslatedText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [activeSmartTool, setActiveSmartTool] = useState<SmartToolType | null>(null);
  const [selectedTone, setSelectedTone] = useState<ToneType>('formal');
  const [aiSummary, setAiSummary] = useState<string | null>(null);

  const { addTranslation, toggleFavorite, history } = useTranslation();
  const { addToast } = useToast();

  const handleTranslate = async () => {
    if (!sourceText.trim()) return;
    setIsLoading(true);
    try {
      const res = await ApiService.translate(sourceText, sourceLang, targetLang);
      setTranslatedText(res.translatedText);
      addTranslation({
        sourceText,
        translatedText: res.translatedText,
        sourceLang: res.sourceLang || sourceLang,
        targetLang,
        category: 'text',
      });
    } catch (err) {
      addToast('Translation error occurred', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (sourceText.trim()) {
        handleTranslate();
      } else {
        setTranslatedText('');
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [sourceText, sourceLang, targetLang]);

  const handleSwap = () => {
    if (sourceLang === 'auto') {
      setSourceLang(targetLang);
      setTargetLang('en');
    } else {
      setSourceLang(targetLang);
      setTargetLang(sourceLang);
    }
    setSourceText(translatedText);
    setTranslatedText(sourceText);
  };

  const handleCopy = async () => {
    if (!translatedText) return;
    const ok = await copyToClipboard(translatedText);
    if (ok) {
      setIsCopied(true);
      addToast('Translated text copied to clipboard!', 'success');
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  const handleSpeak = (text: string, lang: string) => {
    if (!text) return;
    SpeechService.speak(text, lang === 'auto' ? 'en' : lang);
    addToast(`Playing audio (${lang.toUpperCase()})...`, 'info');
  };

  const handleApplySmartTool = async (tool: SmartToolType) => {
    if (!translatedText && !sourceText) return;
    setActiveSmartTool(tool);
    setIsLoading(true);
    try {
      const targetInput = translatedText || sourceText;
      const res = await ApiService.applyAiTool(targetInput, tool, selectedTone);
      if (tool === 'summarize') {
        setAiSummary(res.result);
      } else {
        setTranslatedText(res.result);
      }
      addToast(`AI ${tool.toUpperCase()} applied successfully!`, 'success');
    } catch {
      addToast('Failed to execute AI tool', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const currentSavedRecord = history.find(h => h.sourceText === sourceText && h.targetLang === targetLang);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-3">
            <Sparkles className="w-7 h-7 text-indigo-400" />
            AI Text Translator
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Real-time neural translation with AI tone polishing, grammar refinement, and audio playback.
          </p>
        </div>

        {/* Quick Toolbar */}
        <div className="flex items-center space-x-2">
          {currentSavedRecord && (
            <button
              onClick={() => toggleFavorite(currentSavedRecord.id)}
              className={`p-2 rounded-xl border text-xs font-semibold flex items-center space-x-1.5 transition-all ${
                currentSavedRecord.isFavorite
                  ? 'bg-amber-500/20 border-amber-500/40 text-amber-400'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              <Star className={`w-4 h-4 ${currentSavedRecord.isFavorite ? 'fill-amber-400' : ''}`} />
              <span>{currentSavedRecord.isFavorite ? 'Favorited' : 'Bookmark'}</span>
            </button>
          )}

          <button
            onClick={() => downloadFile(translatedText || sourceText, `translation-${targetLang}.txt`)}
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white text-xs flex items-center space-x-1.5"
          >
            <Download className="w-4 h-4 text-indigo-400" />
            <span>Export TXT</span>
          </button>
        </div>
      </div>

      {/* Main Dual Box Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Source Box */}
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-xl flex flex-col justify-between shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div className="w-48">
              <LanguageSelector selectedCode={sourceLang} onSelect={setSourceLang} allowAuto label="Source Language" />
            </div>
            <button
              onClick={() => setSourceText('')}
              className="text-xs text-slate-500 hover:text-slate-300"
              title="Clear input"
            >
              Clear
            </button>
          </div>

          <textarea
            value={sourceText}
            onChange={(e) => setSourceText(e.target.value)}
            placeholder="Type or paste text to translate..."
            className="w-full h-64 p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500/80 resize-none leading-relaxed"
          />

          <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-xs text-slate-400">
            <div className="flex items-center space-x-3">
              <span>{countCharacters(sourceText)} chars</span>
              <span>•</span>
              <span>{countWords(sourceText)} words</span>
            </div>
            <button
              onClick={() => handleSpeak(sourceText, sourceLang)}
              className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
              title="Listen original text"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Swap Control Middle (Desktop Absolute/Mobile Centered) */}
        <div className="hidden lg:flex absolute left-1/2 top-72 -translate-x-1/2 z-20">
          <button
            onClick={handleSwap}
            className="w-10 h-10 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white flex items-center justify-center shadow-lg shadow-indigo-600/30 border border-indigo-400/40 hover:scale-110 transition-all"
            title="Swap languages"
          >
            <ArrowRightLeft className="w-4 h-4" />
          </button>
        </div>

        {/* Target Translation Box */}
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-xl flex flex-col justify-between shadow-xl space-y-4 relative">
          <div className="flex items-center justify-between">
            <div className="w-48">
              <LanguageSelector selectedCode={targetLang} onSelect={setTargetLang} label="Target Language" />
            </div>

            {/* Mobile Swap */}
            <button onClick={handleSwap} className="lg:hidden p-2 rounded-xl bg-slate-800 text-indigo-400">
              <ArrowRightLeft className="w-4 h-4" />
            </button>
          </div>

          <div className="relative w-full h-64 p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl text-sm text-indigo-200 overflow-y-auto leading-relaxed">
            {isLoading ? (
              <div className="h-full flex items-center justify-center text-slate-400 text-xs space-x-2">
                <Sparkles className="w-4 h-4 animate-spin text-indigo-400" />
                <span>Translating with neural engine...</span>
              </div>
            ) : translatedText ? (
              translatedText
            ) : (
              <span className="text-slate-600 italic">Translation will appear here instantly...</span>
            )}
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-xs text-slate-400">
            <div className="flex items-center space-x-3">
              <span>{countCharacters(translatedText)} chars</span>
              <span>•</span>
              <span>{countWords(translatedText)} words</span>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => handleSpeak(translatedText, targetLang)}
                className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white"
                title="Speak translation"
              >
                <Volume2 className="w-4 h-4 text-indigo-400" />
              </button>
              <button
                onClick={handleCopy}
                className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white"
                title="Copy translation"
              >
                {isCopied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* AI Smart Assistant Toolbar */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Wand2 className="w-5 h-5 text-indigo-400" />
            <h3 className="text-sm font-bold text-white">AI Smart Assistant Tools</h3>
          </div>
          <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300">
            GPT-4o Enhanced
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          <button
            onClick={() => handleApplySmartTool('grammar')}
            className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 text-left space-y-1 transition-all group"
          >
            <div className="flex items-center space-x-2 text-indigo-400 group-hover:text-white">
              <Check className="w-4 h-4" />
              <span className="text-xs font-bold">Fix Grammar</span>
            </div>
            <p className="text-[11px] text-slate-400">Correct syntax & punctuation errors</p>
          </button>

          <button
            onClick={() => handleApplySmartTool('rewrite')}
            className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 text-left space-y-1 transition-all group"
          >
            <div className="flex items-center space-x-2 text-purple-400 group-hover:text-white">
              <Feather className="w-4 h-4" />
              <span className="text-xs font-bold">AI Rewrite</span>
            </div>
            <p className="text-[11px] text-slate-400">Paraphrase for optimal clarity</p>
          </button>

          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-400">Tone Polish</span>
              <select
                value={selectedTone}
                onChange={(e) => setSelectedTone(e.target.value as ToneType)}
                className="bg-slate-950 text-[10px] text-slate-200 rounded px-1 py-0.5 border border-slate-800"
              >
                <option value="formal">Formal</option>
                <option value="casual">Casual</option>
                <option value="executive">Executive</option>
                <option value="poetic">Poetic</option>
              </select>
            </div>
            <button
              onClick={() => handleApplySmartTool('tone')}
              className="text-[11px] text-slate-400 hover:text-white underline block pt-1"
            >
              Apply {selectedTone} tone
            </button>
          </div>

          <button
            onClick={() => handleApplySmartTool('summarize')}
            className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 text-left space-y-1 transition-all group"
          >
            <div className="flex items-center space-x-2 text-emerald-400 group-hover:text-white">
              <FileSpreadsheet className="w-4 h-4" />
              <span className="text-xs font-bold">AI Summarize</span>
            </div>
            <p className="text-[11px] text-slate-400">Extract key bullet points</p>
          </button>
        </div>

        {/* AI Summary Output Display if generated */}
        {aiSummary && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-xl bg-indigo-950/40 border border-indigo-500/30 text-xs text-indigo-200 space-y-2"
          >
            <div className="flex items-center justify-between">
              <span className="font-bold uppercase tracking-wider text-[10px] text-indigo-400">AI Summary Output</span>
              <button onClick={() => setAiSummary(null)} className="text-slate-400 hover:text-white">Dismiss</button>
            </div>
            <pre className="font-sans whitespace-pre-wrap leading-relaxed">{aiSummary}</pre>
          </motion.div>
        )}
      </div>
    </div>
  );
};
