import React, { useState } from 'react';
import { Globe, ArrowRight, Sparkles, ExternalLink, RefreshCw, Eye } from 'lucide-react';
import { LanguageSelector } from '../components/common/LanguageSelector';
import { ApiService } from '../services/api';
import { useToast } from '../context/ToastContext';

export const WebsiteTranslatorPage: React.FC = () => {
  const [url, setUrl] = useState('https://news.ycombinator.com');
  const [targetLang, setTargetLang] = useState('es');
  const [isLoading, setIsLoading] = useState(false);
  const [translatedNodes, setTranslatedNodes] = useState<{ original: string; translated: string }[]>([]);
  const { addToast } = useToast();

  const handleTranslateWebpage = async () => {
    if (!url.trim()) return;
    setIsLoading(true);
    setTimeout(async () => {
      const mockWebNodes = [
        'Hacker News: Technology & Startup Discussions',
        'Show HN: LinguaAI - Next Generation Neural Translation Engine',
        'Ask HN: How are you approaching multilingual LLM fine-tuning?',
        'Comments & Community Guidelines for Global Contributors'
      ];

      const translated = await Promise.all(
        mockWebNodes.map(async (text) => {
          const res = await ApiService.translate(text, 'en', targetLang);
          return { original: text, translated: res.translatedText };
        })
      );

      setTranslatedNodes(translated);
      setIsLoading(false);
      addToast(`Website content translated to ${targetLang.toUpperCase()}`, 'success');
    }, 1000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="border-b border-slate-800 pb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-3">
          <Globe className="w-7 h-7 text-cyan-400" />
          Website Webpage Translator
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Enter any public URL to extract, translate, and inspect DOM text nodes while maintaining layout aesthetics.
        </p>
      </div>

      {/* URL Input Bar */}
      <div className="flex flex-col sm:flex-row items-center gap-3 p-4 rounded-2xl bg-slate-900 border border-slate-800">
        <div className="relative w-full">
          <Globe className="w-4 h-4 text-slate-500 absolute left-3 top-3.5" />
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Enter website URL (e.g. https://example.com)"
            className="w-full pl-9 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>
        <div className="w-full sm:w-48">
          <LanguageSelector selectedCode={targetLang} onSelect={setTargetLang} label="Translate To" />
        </div>
        <button
          onClick={handleTranslateWebpage}
          className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold whitespace-nowrap flex items-center justify-center space-x-1.5 shadow-lg shadow-indigo-600/30"
        >
          <Sparkles className="w-4 h-4" />
          <span>Translate Website</span>
        </button>
      </div>

      {/* Translated Webpage Preview Engine */}
      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 rounded-full bg-rose-500" />
            <span className="w-3 h-3 rounded-full bg-amber-500" />
            <span className="w-3 h-3 rounded-full bg-emerald-500" />
            <span className="text-xs font-mono text-slate-400 ml-2 truncate max-w-xs">{url}</span>
          </div>
          <a href={url} target="_blank" rel="noreferrer" className="text-xs text-indigo-400 hover:underline flex items-center space-x-1">
            <span>Open Original</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {isLoading ? (
          <div className="h-64 flex items-center justify-center text-slate-400 text-xs space-x-2">
            <Sparkles className="w-4 h-4 animate-spin text-cyan-400" />
            <span>Fetching webpage DOM nodes and executing neural translation...</span>
          </div>
        ) : translatedNodes.length > 0 ? (
          <div className="space-y-3">
            {translatedNodes.map((node, i) => (
              <div key={i} className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 space-y-1">
                <p className="text-[11px] text-slate-500">{node.original}</p>
                <p className="text-xs font-bold text-indigo-300">{node.translated}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="h-64 flex items-center justify-center text-slate-500 text-xs">
            Enter a URL and click "Translate Website" to view translated webpage content.
          </div>
        )}
      </div>
    </div>
  );
};
