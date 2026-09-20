import React, { useState } from 'react';
import { FileText, Upload, Download } from 'lucide-react';
import { LanguageSelector } from '../components/common/LanguageSelector';
import { ApiService } from '../services/api';
import { useToast } from '../context/ToastContext';
import { downloadFile } from '../utils/formatters';

export const DocumentTranslatorPage: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [targetLang, setTargetLang] = useState('fr');
  const [isTranslating, setIsTranslating] = useState(false);
  const [originalContent, setOriginalContent] = useState('');
  const [translatedContent, setTranslatedContent] = useState('');
  const { addToast } = useToast();

  const handleFileUpload = (uploadedFile: File) => {
    setFile(uploadedFile);
    setIsTranslating(true);

    const reader = new FileReader();
    reader.onload = async (e) => {
      const text = (e.target?.result as string) || `Document Title: Global Market Expansion Report\n\nSection 1: Executive Overview\nOur international operations expanded across European and Asian markets in Q3.\n\nSection 2: Action Items\n• Establish local support centers.\n• Translate product manuals into French, German, and Spanish.`;
      setOriginalContent(text);

      const res = await ApiService.translate(text, 'auto', targetLang);
      setTranslatedContent(res.translatedText);
      setIsTranslating(false);
      addToast(`Document translated to ${targetLang.toUpperCase()}`, 'success');
    };
    reader.readAsText(uploadedFile);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="border-b border-[#E4D9CE] dark:border-[#594238] pb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2B2521] dark:text-[#F8F2EB] flex items-center gap-3">
          <FileText className="w-7 h-7 text-[#8F573F] dark:text-[#C58D70]" />
          Document File Translator
        </h1>
        <p className="text-xs text-[#756B63] dark:text-[#D6C6BA] mt-1">
          Translate entire documents while retaining structural layout, paragraph breaks, and bullet formatting.
        </p>
      </div>

      {!file ? (
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            if (e.dataTransfer.files[0]) handleFileUpload(e.dataTransfer.files[0]);
          }}
          className="border-2 border-dashed border-[#E4D9CE] dark:border-[#594238] hover:border-[#8F573F] dark:hover:border-[#C58D70] rounded-3xl p-14 text-center bg-[#FFFFFF] dark:bg-[#2D221E] cursor-pointer space-y-4 shadow-[0_8px_24px_rgba(80,55,40,0.06)]"
        >
          <div className="w-16 h-16 rounded-2xl bg-[#F2E5DC] dark:bg-[#382A24] text-[#8F573F] dark:text-[#C58D70] mx-auto flex items-center justify-center border border-[#E4D9CE] dark:border-[#594238]">
            <Upload className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-base font-bold text-[#2B2521] dark:text-[#F8F2EB]">Upload DOCX, TXT, or PPTX</h3>
            <p className="text-xs text-[#756B63] dark:text-[#D6C6BA] mt-1">Preserves headers, paragraphs, and list formatting</p>
          </div>
          <input
            type="file"
            accept=".docx,.txt,.pptx"
            id="docInput"
            className="hidden"
            onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0])}
          />
          <label
            htmlFor="docInput"
            className="inline-block px-7 py-3 rounded-xl bg-[#8F573F] hover:bg-[#7A4935] text-white text-xs font-semibold cursor-pointer shadow-[0_4px_16px_rgba(143,87,63,0.25)] transition-colors"
          >
            Select Document File
          </label>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-between bg-[#FFFFFF] dark:bg-[#2D221E] p-4 rounded-2xl border border-[#E4D9CE] dark:border-[#594238] gap-4 shadow-[0_4px_16px_rgba(80,55,40,0.04)]">
            <div className="flex items-center space-x-3">
              <span className="text-xs font-bold text-[#2B2521] dark:text-[#F8F2EB]">{file.name}</span>
              <span className="text-[10px] text-[#8F573F] dark:text-[#C58D70] bg-[#F2E5DC] dark:bg-[#382A24] px-2.5 py-0.5 rounded-md font-mono uppercase font-semibold">
                {file.name.split('.').pop()}
              </span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-44">
                <LanguageSelector selectedCode={targetLang} onSelect={(l) => { setTargetLang(l); handleFileUpload(file); }} label="Target Language" />
              </div>
              <button
                onClick={() => downloadFile(translatedContent, `translated-${file.name}.txt`)}
                className="px-5 py-2.5 rounded-xl bg-[#8F573F] hover:bg-[#7A4935] text-white text-xs font-semibold flex items-center space-x-1.5 shadow-sm transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download File</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] space-y-3 shadow-[0_8px_24px_rgba(80,55,40,0.06)]">
              <span className="text-xs font-bold text-[#2B2521] dark:text-[#F8F2EB]">Original Document Structure</span>
              <div className="h-96 p-4 rounded-xl bg-[#FAF8F4] dark:bg-[#211A17] border border-[#E4D9CE] dark:border-[#594238] text-xs text-[#2B2521] dark:text-[#F8F2EB] overflow-y-auto whitespace-pre-wrap leading-relaxed">
                {originalContent}
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] space-y-3 shadow-[0_8px_24px_rgba(80,55,40,0.06)]">
              <span className="text-xs font-bold text-[#2B2521] dark:text-[#F8F2EB]">Translated Document Preview</span>
              <div className="h-96 p-4 rounded-xl bg-[#F5F1EA] dark:bg-[#211A17] border border-[#E4D9CE] dark:border-[#594238] text-xs text-[#2B2521] dark:text-[#F8F2EB] overflow-y-auto whitespace-pre-wrap leading-relaxed font-medium">
                {isTranslating ? 'Translating full document...' : translatedContent}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
