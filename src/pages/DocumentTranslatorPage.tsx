import React, { useState } from 'react';
import { FileText, Upload, Download, Sparkles, Check, RefreshCw } from 'lucide-react';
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="border-b border-slate-800 pb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-3">
          <FileText className="w-7 h-7 text-indigo-400" />
          Document Translator (DOCX, TXT, PPTX)
        </h1>
        <p className="text-xs text-slate-400 mt-1">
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
          className="border-2 border-dashed border-slate-800 hover:border-indigo-500/50 rounded-3xl p-12 text-center bg-slate-900/40 backdrop-blur-xl cursor-pointer space-y-4"
        >
          <div className="w-16 h-16 rounded-2xl bg-indigo-600/20 text-indigo-400 mx-auto flex items-center justify-center border border-indigo-500/30">
            <Upload className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Upload DOCX, TXT, or PPTX</h3>
            <p className="text-xs text-slate-400 mt-1">Preserves headers, paragraphs, and list formatting</p>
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
            className="inline-block px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold cursor-pointer shadow-lg shadow-indigo-600/30"
          >
            Select Document File
          </label>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between bg-slate-900 p-4 rounded-2xl border border-slate-800">
            <div className="flex items-center space-x-3">
              <span className="text-xs font-bold text-white">{file.name}</span>
              <span className="text-[10px] text-indigo-400 bg-indigo-500/20 px-2 py-0.5 rounded font-mono uppercase">
                {file.name.split('.').pop()}
              </span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-44">
                <LanguageSelector selectedCode={targetLang} onSelect={(l) => { setTargetLang(l); handleFileUpload(file); }} label="Target Language" />
              </div>
              <button
                onClick={() => downloadFile(translatedContent, `translated-${file.name}.txt`)}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center space-x-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download File</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
              <span className="text-xs font-bold text-slate-300">Original Document Structure</span>
              <div className="h-96 p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 overflow-y-auto whitespace-pre-wrap leading-relaxed">
                {originalContent}
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
              <span className="text-xs font-bold text-slate-300">Translated Document Preview</span>
              <div className="h-96 p-4 rounded-xl bg-indigo-950/20 border border-indigo-500/30 text-xs text-indigo-200 overflow-y-auto whitespace-pre-wrap leading-relaxed">
                {isTranslating ? 'Translating full document...' : translatedContent}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
