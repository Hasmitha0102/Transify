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
  const [spokenText, setSpokenText] = useState('Hello, welcome to LinguaAI voice translation system.');
  const [translatedText, setTranslatedText] = useState('Hola, bienvenido al sistema de traducción de voz LinguaAI.');
  const [recognitionInstance, setRecognitionInstance] = useState<any>(null);
  const [isCopied, setIsCopied] = useState(false);

  const { addTranslation } = useTranslation();
  const { addToast } = useToast();

  const handleTranslateSpoken = async (text: string, srcL = sourceLang, tgtL = targetLang) => {
    if (!text.trim()) return;
    const res = await ApiService.translate(text, srcL, tgtL);
    setTranslatedText(res.translatedText);
    addTranslation({
      sourceText: text,
      translatedText: res.translatedText,
      sourceLang: srcL,
      targetLang: tgtL,
      category: 'voice',
    });
  };

  const toggleRecording = () => {
    if (isRecording) {
      if (recognitionInstance) recognitionInstance.stop();
      setIsRecording(false);
      addToast('Microphone recording stopped.', 'info');
    } else {
      const rec = SpeechService.createRecognition(
        sourceLang,
        (text) => {
          setSpokenText(text);
          handleTranslateSpoken(text, sourceLang, targetLang);
        },
        (err) => {
          console.warn('Speech error', err);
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 text-center">
      {/* Header */}
      <div className="border-b border-slate-800 pb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center justify-center gap-3">
          <Mic className="w-7 h-7 text-amber-400" />
          Voice & Speech Translator
        </h1>
        <p className="text-xs text-slate-400 mt-1 max-w-xl mx-auto">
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
          className={`w-24 h-24 rounded-full flex items-center justify-center transition-all ${
            isRecording
              ? 'bg-rose-600 text-white animate-pulse shadow-2xl shadow-rose-500/50 scale-110'
              : 'bg-gradient-to-tr from-amber-500 to-orange-600 text-white shadow-xl shadow-amber-500/30 hover:scale-105'
          }`}
          title={isRecording ? 'Stop Recording' : 'Start Recording'}
        >
          {isRecording ? <MicOff className="w-10 h-10" /> : <Mic className="w-10 h-10" />}
        </button>
        <span className="text-xs font-semibold text-slate-300">
          {isRecording ? 'Listening... Speak clearly into your microphone' : 'Click microphone to start speech recognition'}
        </span>
      </div>

      {/* Spoken & Translated Display */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left max-w-5xl mx-auto">
        {/* Input Speech Box */}
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs font-bold text-slate-400 mb-3">
              <span>Speech Transcript (STT)</span>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => SpeechService.speak(spokenText, sourceLang)}
                  className="p-1 rounded text-slate-400 hover:text-white"
                  title="Listen Original"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
                <button
                  onClick={handleClear}
                  className="p-1 rounded text-slate-400 hover:text-rose-400"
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
                handleTranslateSpoken(e.target.value, sourceLang, targetLang);
              }}
              placeholder="Spoken words will display here in real-time..."
              className="w-full h-40 p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 resize-none leading-relaxed"
            />
          </div>
        </div>

        {/* Output Translation Box */}
        <div className="p-6 rounded-2xl bg-indigo-950/30 border border-indigo-500/40 space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs font-bold text-indigo-300 mb-3">
              <span className="flex items-center space-x-1.5">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <span>Translated Speech Output</span>
              </span>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => SpeechService.speak(translatedText, targetLang)}
                  className="p-1.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500"
                  title="Play Text-To-Speech (TTS)"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
                <button
                  onClick={handleCopy}
                  className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
                  title="Copy Text"
                >
                  {isCopied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => downloadFile(translatedText, 'voice-translation.txt')}
                  className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
                  title="Download TXT"
                >
                  <Download className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="w-full h-40 p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl text-sm text-indigo-100 font-medium overflow-y-auto leading-relaxed">
              {translatedText || <span className="text-slate-600 italic">Translated speech will appear here...</span>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
