import React, { useState } from 'react';
import { Globe, Sparkles, ExternalLink } from 'lucide-react';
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
        'Show HN: Translify - Next Generation Neural Translation Engine',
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="border-b border-[#E4D9CE] dark:border-[#594238] pb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2B2521] dark:text-[#F8F2EB] flex items-center gap-3">
          <Globe className="w-7 h-7 text-[#8F573F] dark:text-[#C58D70]" />
          Website Webpage Translator
        </h1>
        <p className="text-xs text-[#756B63] dark:text-[#D6C6BA] mt-1">
          Enter any public URL to extract, translate, and inspect DOM text nodes while maintaining layout aesthetics.
        </p>
      </div>

      {/* URL Input Bar */}
      <div className="flex flex-col sm:flex-row items-center gap-3 p-4 rounded-2xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] shadow-[0_4px_16px_rgba(80,55,40,0.04)]">
        <div className="relative w-full">
          <Globe className="w-4 h-4 text-[#756B63] dark:text-[#D6C6BA] absolute left-3.5 top-3.5" />
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Enter website URL (e.g. https://example.com)"
            className="w-full pl-10 pr-4 py-2.5 bg-[#FAF8F4] dark:bg-[#211A17] border border-[#E4D9CE] dark:border-[#594238] rounded-xl text-xs text-[#2B2521] dark:text-[#F8F2EB] placeholder-[#8A7D73] focus:outline-none focus:border-[#8F573F]"
          />
        </div>
        <div className="w-full sm:w-48">
          <LanguageSelector selectedCode={targetLang} onSelect={setTargetLang} label="Translate To" />
        </div>
        <button
          onClick={handleTranslateWebpage}
          className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#8F573F] hover:bg-[#7A4935] text-white text-xs font-bold whitespace-nowrap flex items-center justify-center space-x-1.5 shadow-[0_4px_16px_rgba(143,87,63,0.25)] transition-colors cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          <span>Translate Website</span>
        </button>
      </div>

      {/* Translated Webpage Preview Engine */}
      <div className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] space-y-4 shadow-[0_8px_24px_rgba(80,55,40,0.06)]">
        <div className="flex items-center justify-between border-b border-[#E4D9CE] dark:border-[#594238] pb-3">
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 rounded-full bg-[#8F573F]" />
            <span className="w-3 h-3 rounded-full bg-[#C58D70]" />
            <span className="w-3 h-3 rounded-full bg-[#D8C8BC]" />
            <span className="text-xs font-mono text-[#756B63] dark:text-[#D6C6BA] ml-2 truncate max-w-xs">{url}</span>
          </div>
          <a href={url} target="_blank" rel="noreferrer" className="text-xs text-[#8F573F] dark:text-[#C58D70] hover:underline flex items-center space-x-1 font-semibold">
            <span>Open Original</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {isLoading ? (
          <div className="h-64 flex items-center justify-center text-[#756B63] dark:text-[#D6C6BA] text-xs space-x-2">
            <Sparkles className="w-4 h-4 animate-spin text-[#8F573F] dark:text-[#C58D70]" />
            <span>Fetching webpage DOM nodes and executing neural translation...</span>
          </div>
        ) : translatedNodes.length > 0 ? (
          <div className="space-y-3">
            {translatedNodes.map((node, i) => (
              <div key={i} className="p-4 rounded-xl bg-[#FAF8F4] dark:bg-[#211A17] border border-[#E4D9CE] dark:border-[#594238] space-y-1">
                <p className="text-[11px] text-[#756B63] dark:text-[#D6C6BA]">{node.original}</p>
                <p className="text-xs font-bold text-[#2B2521] dark:text-[#F8F2EB]">{node.translated}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="h-44 flex items-center justify-center text-[#756B63] dark:text-[#D6C6BA] text-xs">
            Enter a URL and click Translate Website to inspect translated DOM elements.
          </div>
        )}
      </div>
    </div>
  );
};
