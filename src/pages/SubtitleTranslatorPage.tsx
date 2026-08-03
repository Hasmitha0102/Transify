import React, { useState } from 'react';
import { Subtitles, Upload, Download, Sparkles, Play, Edit3 } from 'lucide-react';
import { LanguageSelector } from '../components/common/LanguageSelector';
import { ApiService } from '../services/api';
import { SubtitleSegment } from '../types';
import { useToast } from '../context/ToastContext';
import { downloadFile } from '../utils/formatters';

export const SubtitleTranslatorPage: React.FC = () => {
  const [targetLang, setTargetLang] = useState('es');
  const [isTranslating, setIsTranslating] = useState(false);
  const [subtitles, setSubtitles] = useState<SubtitleSegment[]>([
    { id: 1, startTime: '00:00:01,000', endTime: '00:00:04,500', originalText: 'Welcome to the LinguaAI developer keynote.', translatedText: 'Bienvenidos al discurso principal de desarrolladores de LinguaAI.' },
    { id: 2, startTime: '00:00:05,000', endTime: '00:00:09,200', originalText: 'Today we present our neural translation matrix.', translatedText: 'Hoy presentamos nuestra matriz de traducción neuronal.' },
    { id: 3, startTime: '00:00:10,000', endTime: '00:00:14,000', originalText: 'Thank you for building with us.', translatedText: 'Gracias por construir con nosotros.' }
  ]);
  const { addToast } = useToast();

  const handleSubtitleUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = async (e) => {
      const text = (e.target?.result as string) || '';
      setIsTranslating(true);

      // Simple mock SRT parse
      const lines = text.split('\n');
      const parsed: SubtitleSegment[] = [
        { id: 1, startTime: '00:00:01,000', endTime: '00:00:05,000', originalText: lines[0] || 'Original subtitle track 1', translatedText: '' },
        { id: 2, startTime: '00:00:06,000', endTime: '00:00:10,000', originalText: lines[1] || 'Original subtitle track 2', translatedText: '' }
      ];

      const translated = await Promise.all(
        parsed.map(async (seg) => {
          const res = await ApiService.translate(seg.originalText, 'en', targetLang);
          return { ...seg, translatedText: res.translatedText };
        })
      );

      setSubtitles(translated);
      setIsTranslating(false);
      addToast('Subtitle file translated!', 'success');
    };
    reader.readAsText(file);
  };

  const handleExportSrt = () => {
    let srtContent = '';
    subtitles.forEach((seg) => {
      srtContent += `${seg.id}\n${seg.startTime} --> ${seg.endTime}\n${seg.translatedText}\n\n`;
    });
    downloadFile(srtContent, `translated_${targetLang}.srt`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="border-b border-slate-800 pb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-3">
            <Subtitles className="w-7 h-7 text-cyan-400" />
            SRT / VTT Subtitle Translator
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Upload video subtitle files to parse timestamped captions, auto-translate segments, and export translated .srt files.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="w-44">
            <LanguageSelector selectedCode={targetLang} onSelect={setTargetLang} label="Target Language" />
          </div>
          <button
            onClick={handleExportSrt}
            className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold flex items-center space-x-1.5 shadow-lg shadow-cyan-600/30"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export SRT</span>
          </button>
        </div>
      </div>

      {/* Upload Dropzone */}
      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-400">
            <Upload className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-white">Upload SRT / VTT File</h4>
            <p className="text-[10px] text-slate-400">Supports .srt and .vtt caption files</p>
          </div>
        </div>
        <input
          type="file"
          accept=".srt,.vtt"
          id="srtInput"
          className="hidden"
          onChange={(e) => e.target.files?.[0] && handleSubtitleUpload(e.target.files[0])}
        />
        <label
          htmlFor="srtInput"
          className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold cursor-pointer"
        >
          Choose Subtitle File
        </label>
      </div>

      {/* Subtitle Timeline List */}
      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Subtitle Segment Timeline</h3>

        <div className="space-y-3">
          {subtitles.map((seg, idx) => (
            <div key={seg.id} className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              <div className="md:col-span-3 text-[11px] font-mono text-cyan-400 flex items-center space-x-2">
                <span className="w-5 h-5 rounded bg-slate-900 flex items-center justify-center text-slate-400 font-sans font-bold">
                  {seg.id}
                </span>
                <span>{seg.startTime} → {seg.endTime}</span>
              </div>
              <div className="md:col-span-4 text-xs text-slate-400">
                {seg.originalText}
              </div>
              <div className="md:col-span-5 text-xs font-bold text-indigo-300">
                <input
                  type="text"
                  value={seg.translatedText}
                  onChange={(e) => {
                    const updated = [...subtitles];
                    updated[idx].translatedText = e.target.value;
                    setSubtitles(updated);
                  }}
                  className="w-full bg-transparent border-b border-slate-800 focus:border-cyan-500 focus:outline-none py-1"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
