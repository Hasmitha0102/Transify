import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRightLeft,
  Copy,
  Volume2,
  Download,
  Star,
  Sparkles,
  Check,
  Wand2,
  Feather,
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
  const [detectedSourceLang, setDetectedSourceLang] = useState<string>('');
  const [sourceText, setSourceText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [activeSmartTool, setActiveSmartTool] = useState<SmartToolType | null>(null);
  const [selectedTone, setSelectedTone] = useState<ToneType>('formal');
  const [aiSummary, setAiSummary] = useState<string | null>(null);

  const isTranslatingRef = useRef(false);

  const { addTranslation, toggleFavorite, history } = useTranslation();
  const { addToast } = useToast();

  const handleTranslate = async () => {
    const cleanInput = sourceText.trim();
    if (!cleanInput) {
      addToast('Please enter text to translate.', 'warning');
      return;
    }
    if (isLoading || isTranslatingRef.current) return;

    isTranslatingRef.current = true;
    setIsLoading(true);
    try {
      const res = await ApiService.translate(cleanInput, sourceLang, targetLang);
      if (res && res.translatedText) {
        setTranslatedText(res.translatedText);
        const resolvedSource = res.sourceLang || (sourceLang === 'auto' ? 'en' : sourceLang);
        setDetectedSourceLang(resolvedSource);
        addTranslation({
          sourceText: cleanInput,
          translatedText: res.translatedText,
          sourceLang: resolvedSource,
          targetLang,
          category: 'text',
        });
      } else {
        addToast('Translation service did not return a result.', 'error');
      }
    } catch {
      addToast('Translation error occurred. Please try again.', 'error');
    } finally {
      setIsLoading(false);
      isTranslatingRef.current = false;
    }
  };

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

  const handleSpeak = async (text: string, lang: string) => {
    const clean = (text || '').trim();
    if (!clean) {
      addToast('No text available to play audio.', 'warning');
      return;
    }
    const targetLangCode = lang === 'auto' ? (detectedSourceLang || 'en') : lang;
    const result = await SpeechService.speak(clean, targetLangCode);
    if (!result.success) {
      addToast(result.message, 'warning');
    } else {
      addToast(result.message, 'info');
    }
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E4D9CE] dark:border-[#594238] pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2B2521] dark:text-[#F8F2EB] flex items-center gap-3">
            <Sparkles className="w-7 h-7 text-[#8F573F] dark:text-[#C58D70]" />
            AI Text Translator
          </h1>
          <p className="text-xs text-[#756B63] dark:text-[#D6C6BA] mt-1">
            Real-time neural translation with AI tone polishing, grammar refinement, and audio playback.
          </p>
        </div>

        {/* Quick Toolbar */}
        <div className="flex items-center space-x-2">
          {currentSavedRecord && (
            <button
              onClick={() => toggleFavorite(currentSavedRecord.id)}
              className={`p-2 rounded-xl border text-xs font-semibold flex items-center space-x-1.5 transition-all cursor-pointer ${
                currentSavedRecord.isFavorite
                  ? 'bg-[#F2E5DC] border-[#8F573F] text-[#8F573F] dark:bg-[#49342B] dark:border-[#C58D70] dark:text-[#F8F2EB]'
                  : 'bg-[#FFFFFF] dark:bg-[#2D221E] border-[#E4D9CE] dark:border-[#594238] text-[#756B63] dark:text-[#D6C6BA] hover:text-[#2B2521]'
              }`}
            >
              <Star className={`w-4 h-4 ${currentSavedRecord.isFavorite ? 'fill-[#8F573F] text-[#8F573F] dark:fill-[#C58D70] dark:text-[#C58D70]' : ''}`} />
              <span>{currentSavedRecord.isFavorite ? 'Favorited' : 'Bookmark'}</span>
            </button>
          )}

          <button
            onClick={() => downloadFile(translatedText || sourceText, `translation-${targetLang}.txt`)}
            className="p-2 rounded-xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] text-[#2B2521] dark:text-[#F8F2EB] hover:border-[#8F573F] text-xs flex items-center space-x-1.5 transition-colors cursor-pointer shadow-sm"
          >
            <Download className="w-4 h-4 text-[#8F573F] dark:text-[#C58D70]" />
            <span>Export TXT</span>
          </button>
        </div>
      </div>

      {/* Main Dual Box Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 relative">
        {/* Source Box */}
        <div className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] flex flex-col justify-between shadow-[0_8px_24px_rgba(80,55,40,0.04)] space-y-4">
          <div className="flex items-center justify-between">
            <div className="w-48">
              <LanguageSelector selectedCode={sourceLang} onSelect={setSourceLang} allowAuto label="Source Language" />
            </div>
            <button
              onClick={() => {
                setSourceText('');
                setTranslatedText('');
                setDetectedSourceLang('');
              }}
              className="text-xs text-[#756B63] hover:text-[#2B2521] dark:text-[#D6C6BA] dark:hover:text-[#F8F2EB] transition-colors"
              title="Clear input"
            >
              Clear
            </button>
          </div>

          <textarea
            value={sourceText}
            onChange={(e) => setSourceText(e.target.value)}
            onKeyDown={(e) => {
              if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                e.preventDefault();
                handleTranslate();
              }
            }}
            placeholder="Type or paste text to translate... (Ctrl+Enter to translate)"
            className="w-full h-64 p-3.5 bg-[#FAF8F4] dark:bg-[#211A17] border border-[#E4D9CE] dark:border-[#594238] rounded-xl text-sm text-[#2B2521] dark:text-[#F8F2EB] placeholder-[#8A7D73] focus:outline-none focus:border-[#8F573F] resize-none leading-relaxed"
          />

          <div className="flex items-center justify-between pt-3 border-t border-[#E4D9CE] dark:border-[#594238] text-xs text-[#756B63] dark:text-[#D6C6BA]">
            <div className="flex items-center space-x-3">
              <span>{countCharacters(sourceText)} chars</span>
              <span>•</span>
              <span>{countWords(sourceText)} words</span>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => handleSpeak(sourceText, sourceLang)}
                className="p-1.5 rounded-lg hover:bg-[#F5F1EA] dark:hover:bg-[#382A24] text-[#756B63] hover:text-[#2B2521] dark:text-[#D6C6BA] dark:hover:text-[#F8F2EB] transition-colors"
                title="Listen original text"
              >
                <Volume2 className="w-4 h-4" />
              </button>
              <button
                id="translate-btn"
                onClick={handleTranslate}
                disabled={isLoading || !sourceText.trim()}
                className="px-5 py-2.5 rounded-xl bg-[#8F573F] hover:bg-[#7A4935] disabled:opacity-50 disabled:cursor-not-allowed text-[#FFFFFF] text-xs font-semibold flex items-center space-x-1.5 shadow-[0_4px_16px_rgba(143,87,63,0.25)] transition-all cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <Sparkles className="w-3.5 h-3.5 animate-spin" />
                    <span>Translating...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Translate</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Swap Control Middle (Desktop Absolute/Mobile Centered) */}
        <div className="hidden lg:flex absolute left-1/2 top-72 -translate-x-1/2 z-20">
          <button
            onClick={handleSwap}
            className="w-10 h-10 rounded-full bg-[#8F573F] hover:bg-[#7A4935] text-white flex items-center justify-center shadow-md border border-[#FFFFFF] dark:border-[#2D221E] hover:scale-110 transition-all cursor-pointer"
            title="Swap languages"
          >
            <ArrowRightLeft className="w-4 h-4" />
          </button>
        </div>

        {/* Target Translation Box */}
        <div className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] flex flex-col justify-between shadow-[0_8px_24px_rgba(80,55,40,0.04)] space-y-4 relative">
          <div className="flex items-center justify-between">
            <div className="w-48">
              <LanguageSelector selectedCode={targetLang} onSelect={setTargetLang} label="Target Language" />
            </div>

            {/* Mobile Swap */}
            <button onClick={handleSwap} className="lg:hidden p-2 rounded-xl bg-[#F5F1EA] dark:bg-[#382A24] text-[#8F573F] dark:text-[#C58D70]">
              <ArrowRightLeft className="w-4 h-4" />
            </button>
          </div>

          <div className="relative w-full h-64 p-3.5 bg-[#F5F1EA] border border-[#E4D9CE] text-[#2B2521] dark:bg-[#211A17] dark:border-[#594238] dark:text-[#F8F2EB] rounded-xl text-sm overflow-y-auto leading-relaxed whitespace-pre-wrap font-medium">
            {isLoading ? (
              <div className="h-full flex items-center justify-center text-[#756B63] dark:text-[#D6C6BA] text-xs space-x-2">
                <Sparkles className="w-4 h-4 animate-spin text-[#8F573F] dark:text-[#C58D70]" />
                <span>Translating with neural engine...</span>
              </div>
            ) : translatedText ? (
              translatedText
            ) : (
              <span className="text-[#8A7D73] dark:text-[#B9A79B] italic font-normal">Translation will appear here when you click Translate...</span>
            )}
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-[#E4D9CE] dark:border-[#594238] text-xs text-[#756B63] dark:text-[#D6C6BA]">
            <div className="flex items-center space-x-3">
              <span>{countCharacters(translatedText)} chars</span>
              <span>•</span>
              <span>{countWords(translatedText)} words</span>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => handleSpeak(translatedText, targetLang)}
                className="p-1.5 rounded-lg hover:bg-[#F5F1EA] dark:hover:bg-[#382A24] text-[#756B63] hover:text-[#2B2521] dark:text-[#D6C6BA] dark:hover:text-[#F8F2EB] transition-colors"
                title="Speak translation"
              >
                <Volume2 className="w-4 h-4 text-[#8F573F] dark:text-[#C58D70]" />
              </button>
              <button
                onClick={handleCopy}
                className="p-1.5 rounded-lg hover:bg-[#F5F1EA] dark:hover:bg-[#382A24] text-[#756B63] hover:text-[#2B2521] dark:text-[#D6C6BA] dark:hover:text-[#F8F2EB] transition-colors"
                title="Copy translation"
              >
                {isCopied ? <Check className="w-4 h-4 text-[#8F573F] dark:text-[#C58D70]" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* AI Smart Assistant Toolbar */}
      <div className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] space-y-4 shadow-[0_4px_16px_rgba(80,55,40,0.04)]">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Wand2 className="w-5 h-5 text-[#8F573F] dark:text-[#C58D70]" />
            <h3 className="text-sm font-bold text-[#2B2521] dark:text-[#F8F2EB]">AI Smart Assistant Tools</h3>
          </div>
          <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-[#F2E5DC] text-[#8F573F] dark:bg-[#49342B] dark:text-[#F8F2EB] font-semibold border border-[#E4D9CE] dark:border-[#594238]">
            GPT-4o Enhanced
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          <button
            onClick={() => handleApplySmartTool('grammar')}
            className="p-3 rounded-xl bg-[#FAF8F4] dark:bg-[#211A17] border border-[#E4D9CE] dark:border-[#594238] hover:border-[#8F573F] dark:hover:border-[#C58D70] text-left space-y-1 transition-all group cursor-pointer"
          >
            <div className="flex items-center space-x-2 text-[#8F573F] dark:text-[#C58D70]">
              <Check className="w-4 h-4" />
              <span className="text-xs font-bold">Fix Grammar</span>
            </div>
            <p className="text-[11px] text-[#756B63] dark:text-[#D6C6BA]">Correct syntax & punctuation errors</p>
          </button>

          <button
            onClick={() => handleApplySmartTool('rewrite')}
            className="p-3 rounded-xl bg-[#FAF8F4] dark:bg-[#211A17] border border-[#E4D9CE] dark:border-[#594238] hover:border-[#8F573F] dark:hover:border-[#C58D70] text-left space-y-1 transition-all group cursor-pointer"
          >
            <div className="flex items-center space-x-2 text-[#8F573F] dark:text-[#C58D70]">
              <Feather className="w-4 h-4" />
              <span className="text-xs font-bold">AI Rewrite</span>
            </div>
            <p className="text-[11px] text-[#756B63] dark:text-[#D6C6BA]">Paraphrase for optimal clarity</p>
          </button>

          <div className="p-3 rounded-xl bg-[#FAF8F4] dark:bg-[#211A17] border border-[#E4D9CE] dark:border-[#594238] space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#8F573F] dark:text-[#C58D70]">Tone Polish</span>
              <select
                value={selectedTone}
                onChange={(e) => setSelectedTone(e.target.value as ToneType)}
                className="bg-[#FFFFFF] dark:bg-[#2D221E] text-[10px] text-[#2B2521] dark:text-[#F8F2EB] rounded px-1.5 py-0.5 border border-[#E4D9CE] dark:border-[#594238] focus:outline-none"
              >
                <option value="formal">Formal</option>
                <option value="casual">Casual</option>
                <option value="executive">Executive</option>
                <option value="poetic">Poetic</option>
              </select>
            </div>
            <button
              onClick={() => handleApplySmartTool('tone')}
              className="text-[11px] text-[#756B63] dark:text-[#D6C6BA] hover:text-[#8F573F] dark:hover:text-[#C58D70] underline block pt-1 transition-colors cursor-pointer"
            >
              Apply {selectedTone} tone
            </button>
          </div>

          <button
            onClick={() => handleApplySmartTool('summarize')}
            className="p-3 rounded-xl bg-[#FAF8F4] dark:bg-[#211A17] border border-[#E4D9CE] dark:border-[#594238] hover:border-[#8F573F] dark:hover:border-[#C58D70] text-left space-y-1 transition-all group cursor-pointer"
          >
            <div className="flex items-center space-x-2 text-[#8F573F] dark:text-[#C58D70]">
              <FileSpreadsheet className="w-4 h-4" />
              <span className="text-xs font-bold">AI Summarize</span>
            </div>
            <p className="text-[11px] text-[#756B63] dark:text-[#D6C6BA]">Extract key bullet points</p>
          </button>
        </div>

        {/* AI Summary Output Display if generated */}
        {aiSummary && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-xl bg-[#F5F1EA] dark:bg-[#211A17] border border-[#E4D9CE] dark:border-[#594238] text-xs text-[#2B2521] dark:text-[#F8F2EB] space-y-2"
          >
            <div className="flex items-center justify-between">
              <span className="font-bold uppercase tracking-wider text-[10px] text-[#8F573F] dark:text-[#C58D70]">AI Summary Output</span>
              <button onClick={() => setAiSummary(null)} className="text-[#756B63] hover:text-[#2B2521] dark:text-[#D6C6BA] dark:hover:text-[#F8F2EB]">Dismiss</button>
            </div>
            <pre className="font-sans whitespace-pre-wrap leading-relaxed">{aiSummary}</pre>
          </motion.div>
        )}
      </div>
    </div>
  );
};
