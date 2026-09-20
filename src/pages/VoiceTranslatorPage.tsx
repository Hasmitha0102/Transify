import React, { useState } from 'react';
import { Mic, MicOff, Volume2, Download, Sparkles, Copy, Trash2, Check } from 'lucide-react';
import { LanguageSelector } from '../components/common/LanguageSelector';
import { SpeechService } from '../services/speechService';
import { ApiService } from '../services/api';
import { useTranslation } from '../context/TranslationContext';
import { useToast } from '../context/ToastContext';
import { copyToClipboard, downloadFile } from '../utils/formatters';

export const VoiceTranslatorPage: React.FC = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [sourceLang, setSourceLang] = useState('en');
  const [targetLang, setTargetLang] = useState('es');
  const [spokenText, setSpokenText] = useState('Welcome to Translify voice translation system.');
  const [translatedText, setTranslatedText] = useState('Bienvenido al sistema de traducción de voz Translify.');
  const [recognitionInstance, setRecognitionInstance] = useState<any>(null);
  const [isCopied, setIsCopied] = useState(false);

  const isTranslatingRef = React.useRef(false);

  const { addTranslation } = useTranslation();
  const { addToast } = useToast();

  const handleSpeak = async (text: string, lang: string, label: string) => {
    const clean = (text || '').trim();
    if (!clean) {
      addToast(`No ${label} available to play audio.`, 'warning');
      return;
    }
    const result = await SpeechService.speak(clean, lang);
    if (!result.success) {
      addToast(result.message, 'warning');
    } else {
      addToast(result.message, 'info');
    }
  };

  const handleTranslateSpoken = async (text: string, srcL = sourceLang, tgtL = targetLang) => {
    const clean = (text || '').trim();
    if (!clean || isTranslatingRef.current) return;

    isTranslatingRef.current = true;
    try {
      const res = await ApiService.translate(clean, srcL, tgtL);
      if (res && res.translatedText) {
        setTranslatedText(res.translatedText);
        addTranslation({
          sourceText: clean,
          translatedText: res.translatedText,
          sourceLang: srcL,
          targetLang: tgtL,
          category: 'voice',
        });
      }
    } catch {
      addToast('Voice translation error occurred.', 'error');
    } finally {
      isTranslatingRef.current = false;
    }
  };

  const toggleRecording = () => {
    if (isRecording) {
      if (recognitionInstance) recognitionInstance.stop();
      setIsRecording(false);
      addToast('Microphone recording stopped.', 'info');
      if (spokenText.trim()) {
        handleTranslateSpoken(spokenText, sourceLang, targetLang);
      }
    } else {
      const rec = SpeechService.createRecognition(
        sourceLang,
        (text) => {
          setSpokenText(text);
        },
        (err) => {
          console.warn('Speech recognition error', err);
        }
      );
      if (rec) {
        rec.start();
        setRecognitionInstance(rec);
        setIsRecording(true);
        addToast('Listening to microphone... Speak now.', 'success');
      } else {
        addToast('Web Speech recognition is not supported in this browser.', 'warning');
      }
    }
  };

  const handleClear = () => {
    setSpokenText('');
    setTranslatedText('');
    addToast('Voice session cleared.', 'info');
  };

  const handleCopy = async () => {
    if (!translatedText) return;
    await copyToClipboard(translatedText);
    setIsCopied(true);
    addToast('Translated speech copied to clipboard!', 'success');
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 text-center">
      {/* Header */}
      <div className="border-b border-[#E4D9CE] dark:border-[#594238] pb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2B2521] dark:text-[#F8F2EB] flex items-center justify-center gap-3">
          <Mic className="w-7 h-7 text-[#8F573F] dark:text-[#C58D70]" />
          Voice & Speech Translator
        </h1>
        <p className="text-xs text-[#756B63] dark:text-[#D6C6BA] mt-1 max-w-xl mx-auto">
          Speak directly into your microphone for real-time speech recognition, instant Google neural translation, and Text-To-Speech playback.
        </p>
      </div>

      {/* Language selectors */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-lg mx-auto">
        <div className="w-full">
          <LanguageSelector selectedCode={sourceLang} onSelect={setSourceLang} label="Spoken Language" />
        </div>
        <div className="w-full">
          <LanguageSelector
            selectedCode={targetLang}
            onSelect={(l) => {
              setTargetLang(l);
              if (spokenText) handleTranslateSpoken(spokenText, sourceLang, l);
            }}
            label="Target Voice Language"
          />
        </div>
      </div>

      {/* Animated Microphone Hub */}
      <div className="py-6 flex flex-col items-center justify-center space-y-4">
        <button
          onClick={toggleRecording}
          className={`w-24 h-24 rounded-full flex items-center justify-center transition-all cursor-pointer ${
            isRecording
              ? 'bg-[#C58D70] text-white animate-pulse shadow-xl shadow-[#C58D70]/40 scale-105'
              : 'bg-[#8F573F] hover:bg-[#7A4935] text-white shadow-lg shadow-[#8F573F]/25 hover:scale-105'
          }`}
          title={isRecording ? 'Stop Recording' : 'Start Recording'}
        >
          {isRecording ? <MicOff className="w-10 h-10" /> : <Mic className="w-10 h-10" />}
        </button>
        <span className="text-xs font-semibold text-[#756B63] dark:text-[#D6C6BA]">
          {isRecording ? 'Listening... Speak clearly into your microphone' : 'Click microphone to start speech recognition'}
        </span>
      </div>

      {/* Spoken & Translated Display */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left max-w-5xl mx-auto">
        {/* Input Speech Box */}
        <div className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] space-y-4 flex flex-col justify-between shadow-[0_8px_24px_rgba(80,55,40,0.06)]">
          <div>
            <div className="flex items-center justify-between text-xs font-bold text-[#756B63] dark:text-[#D6C6BA] mb-3">
              <span>Speech Transcript (STT)</span>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleTranslateSpoken(spokenText, sourceLang, targetLang)}
                  disabled={!spokenText.trim()}
                  className="px-3 py-1 rounded-lg bg-[#8F573F] hover:bg-[#7A4935] disabled:opacity-50 text-white text-xs font-semibold cursor-pointer transition-colors"
                >
                  Translate
                </button>
                <button
                  onClick={() => handleSpeak(spokenText, sourceLang, 'spoken text')}
                  className="p-1 rounded text-[#756B63] hover:text-[#2B2521] dark:text-[#D6C6BA] dark:hover:text-[#F8F2EB] transition-colors cursor-pointer"
                  title="Listen Original"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
                <button
                  onClick={handleClear}
                  className="p-1 rounded text-[#756B63] hover:text-rose-500 dark:text-[#D6C6BA] transition-colors cursor-pointer"
                  title="Clear Session"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            <textarea
              value={spokenText}
              onChange={(e) => {
                setSpokenText(e.target.value);
              }}
              onKeyDown={(e) => {
                if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                  e.preventDefault();
                  handleTranslateSpoken(spokenText, sourceLang, targetLang);
                }
              }}
              placeholder="Spoken words will display here in real-time... (Ctrl+Enter to translate)"
              className="w-full h-44 p-3.5 bg-[#FAF8F4] border border-[#E4D9CE] text-[#2B2521] dark:bg-[#211A17] dark:border-[#594238] dark:text-[#F8F2EB] rounded-xl text-sm placeholder-[#8A7D73] focus:outline-none focus:border-[#8F573F] resize-none leading-relaxed"
            />
          </div>
        </div>

        {/* Output Translation Box */}
        <div className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] text-[#2B2521] dark:text-[#F8F2EB] space-y-4 flex flex-col justify-between shadow-[0_8px_24px_rgba(80,55,40,0.06)]">
          <div>
            <div className="flex items-center justify-between text-xs font-bold text-[#2B2521] dark:text-[#F8F2EB] mb-3">
              <span className="flex items-center space-x-1.5">
                <Sparkles className="w-4 h-4 text-[#8F573F] dark:text-[#C58D70]" />
                <span>Translated Speech Output</span>
              </span>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleSpeak(translatedText, targetLang, 'translated speech')}
                  className="p-1.5 rounded-lg bg-[#8F573F] text-white hover:bg-[#7A4935] transition-colors cursor-pointer"
                  title="Play Text-To-Speech (TTS)"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
                <button
                  onClick={handleCopy}
                  className="p-1.5 rounded-lg bg-[#FFFFFF] border border-[#D8C8BC] text-[#3A2A24] hover:bg-[#F5F1EA] dark:bg-[#2D221E] dark:border-[#594238] dark:text-[#F8F2EB] dark:hover:bg-[#382A24] transition-colors cursor-pointer"
                  title="Copy Text"
                >
                  {isCopied ? <Check className="w-4 h-4 text-[#8F573F] dark:text-[#C58D70]" /> : <Copy className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => downloadFile(translatedText, 'voice-translation.txt')}
                  className="p-1.5 rounded-lg bg-[#FFFFFF] border border-[#D8C8BC] text-[#3A2A24] hover:bg-[#F5F1EA] dark:bg-[#2D221E] dark:border-[#594238] dark:text-[#F8F2EB] dark:hover:bg-[#382A24] transition-colors cursor-pointer"
                  title="Download TXT"
                >
                  <Download className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="w-full h-44 p-3.5 bg-[#F5F1EA] border border-[#E4D9CE] text-[#2B2521] dark:bg-[#211A17] dark:border-[#594238] dark:text-[#F8F2EB] font-medium overflow-y-auto leading-relaxed whitespace-pre-wrap rounded-xl">
              {translatedText || <span className="text-[#8A7D73] dark:text-[#B9A79B] italic font-normal">Translated speech will appear here...</span>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
