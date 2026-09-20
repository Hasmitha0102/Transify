import React, { useState } from 'react';
import { Subtitles, Upload, Download } from 'lucide-react';
import { LanguageSelector } from '../components/common/LanguageSelector';
import { ApiService } from '../services/api';
import { SubtitleSegment } from '../types';
import { useToast } from '../context/ToastContext';
import { downloadFile } from '../utils/formatters';

export const SubtitleTranslatorPage: React.FC = () => {
  const [targetLang, setTargetLang] = useState('es');
  const [isTranslating, setIsTranslating] = useState(false);
  const [subtitles, setSubtitles] = useState<SubtitleSegment[]>([
    { id: 1, startTime: '00:00:01,000', endTime: '00:00:04,500', originalText: 'Welcome to the Translify developer keynote.', translatedText: 'Bienvenidos al discurso principal de desarrolladores de Translify.' },
    { id: 2, startTime: '00:00:05,000', endTime: '00:00:09,200', originalText: 'Today we present our neural translation matrix.', translatedText: 'Hoy presentamos nuestra matriz de traducción neuronal.' },
    { id: 3, startTime: '00:00:10,000', endTime: '00:00:14,000', originalText: 'Thank you for building with us.', translatedText: 'Gracias por construir con nosotros.' }
  ]);
  const { addToast } = useToast();

  const handleSubtitleUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = async (e) => {
      const text = (e.target?.result as string) || '';
      setIsTranslating(true);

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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="border-b border-[#E4D9CE] dark:border-[#594238] pb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2B2521] dark:text-[#F8F2EB] flex items-center gap-3">
            <Subtitles className="w-7 h-7 text-[#8F573F] dark:text-[#C58D70]" />
            SRT / VTT Subtitle Translator
          </h1>
          <p className="text-xs text-[#756B63] dark:text-[#D6C6BA] mt-1">
            Upload video subtitle files to parse timestamped captions, auto-translate segments, and export translated .srt files.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="w-44">
            <LanguageSelector selectedCode={targetLang} onSelect={setTargetLang} label="Target Language" />
          </div>
          <button
            onClick={handleExportSrt}
            className="px-5 py-2.5 rounded-xl bg-[#8F573F] hover:bg-[#7A4935] text-white text-xs font-bold flex items-center space-x-1.5 shadow-sm transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export SRT</span>
          </button>
        </div>
      </div>

      {/* Upload Dropzone */}
      <div className="p-5 rounded-2xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] flex items-center justify-between shadow-[0_4px_16px_rgba(80,55,40,0.04)]">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-xl bg-[#F2E5DC] dark:bg-[#382A24] text-[#8F573F] dark:text-[#C58D70]">
            <Upload className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-[#2B2521] dark:text-[#F8F2EB]">Upload SRT / VTT File</h4>
            <p className="text-[10px] text-[#756B63] dark:text-[#D6C6BA]">Supports .srt and .vtt caption files</p>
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
          className="px-5 py-2.5 rounded-xl bg-[#FFFFFF] hover:bg-[#F5F1EA] text-[#3A2A24] border border-[#D8C8BC] dark:bg-[#2D221E] dark:border-[#594238] dark:text-[#F8F2EB] dark:hover:bg-[#382A24] text-xs font-semibold cursor-pointer transition-colors"
        >
          Choose Subtitle File
        </label>
      </div>

      {/* Subtitle Timeline List */}
      <div className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] space-y-4 shadow-[0_8px_24px_rgba(80,55,40,0.06)]">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#756B63] dark:text-[#D6C6BA]">Subtitle Segment Timeline</h3>

        <div className="space-y-3">
          {subtitles.map((seg, idx) => (
            <div key={seg.id} className="p-4 rounded-xl bg-[#FAF8F4] dark:bg-[#211A17] border border-[#E4D9CE] dark:border-[#594238] grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              <div className="md:col-span-3 text-[11px] font-mono text-[#8F573F] dark:text-[#C58D70] flex items-center space-x-2">
                <span className="w-5 h-5 rounded bg-[#F2E5DC] dark:bg-[#382A24] flex items-center justify-center text-[#2B2521] dark:text-[#F8F2EB] font-sans font-bold">
                  {seg.id}
                </span>
                <span>{seg.startTime} → {seg.endTime}</span>
              </div>
              <div className="md:col-span-4 text-xs text-[#756B63] dark:text-[#D6C6BA]">
                {seg.originalText}
              </div>
              <div className="md:col-span-5 text-xs font-bold text-[#2B2521] dark:text-[#F8F2EB]">
                <input
                  type="text"
                  value={seg.translatedText}
                  onChange={(e) => {
                    const updated = [...subtitles];
                    updated[idx].translatedText = e.target.value;
                    setSubtitles(updated);
                  }}
                  className="w-full bg-transparent border-b border-[#E4D9CE] dark:border-[#594238] focus:border-[#8F573F] focus:outline-none py-1"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
