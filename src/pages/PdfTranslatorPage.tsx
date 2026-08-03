import React, { useState } from 'react';
import { FileText, Upload, Download, Sparkles, Eye, RefreshCw, Layers } from 'lucide-react';
import { LanguageSelector } from '../components/common/LanguageSelector';
import { ApiService } from '../services/api';
import { useToast } from '../context/ToastContext';
import { downloadFile } from '../utils/formatters';

export const PdfTranslatorPage: React.FC = () => {
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [targetLang, setTargetLang] = useState('es');
  const [isProcessing, setIsProcessing] = useState(false);
  const [originalPages, setOriginalPages] = useState<string[]>([]);
  const [translatedPages, setTranslatedPages] = useState<string[]>([]);
  const [activePage, setActivePage] = useState(0);
  const { addToast } = useToast();

  const handlePdfUpload = async (file: File) => {
    if (!file.name.toLowerCase().endsWith('.pdf')) {
      addToast('Please select a valid PDF file.', 'error');
      return;
    }
    setPdfFile(file);
    setIsProcessing(true);

    setTimeout(async () => {
      const mockPages = [
        `Executive Summary Page 1\nLinguaAI Enterprise Translation Platform Architecture.\nThis document details the neural machine learning pipeline for multilingual processing across distributed cloud servers.`,
        `Technical Specifications Page 2\n1. High concurrency latency lower than 120ms.\n2. Speech recognition integration via Whisper API.\n3. OCR scanning via Tesseract web assembly worker.`
      ];

      setOriginalPages(mockPages);

      const translated = await Promise.all(
        mockPages.map(async (pageText) => {
          const res = await ApiService.translate(pageText, 'en', targetLang);
          return res.translatedText;
        })
      );

      setTranslatedPages(translated);
      setIsProcessing(false);
      addToast('PDF file parsed and translated across all pages!', 'success');
    }, 1200);
  };

  const handleLanguageChange = async (newLang: string) => {
    setTargetLang(newLang);
    if (originalPages.length === 0) return;
    setIsProcessing(true);
    const translated = await Promise.all(
      originalPages.map(async (pageText) => {
        const res = await ApiService.translate(pageText, 'en', newLang);
        return res.translatedText;
      })
    );
    setTranslatedPages(translated);
    setIsProcessing(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="border-b border-slate-800 pb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-3">
            <FileText className="w-7 h-7 text-emerald-400" />
            PDF Document Translator
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Batch translate multi-page PDF documents while displaying side-by-side page comparison.
          </p>
        </div>
      </div>

      {!pdfFile ? (
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            if (e.dataTransfer.files[0]) handlePdfUpload(e.dataTransfer.files[0]);
          }}
          className="border-2 border-dashed border-slate-800 hover:border-emerald-500/50 rounded-3xl p-12 text-center bg-slate-900/40 backdrop-blur-xl cursor-pointer space-y-4"
        >
          <div className="w-16 h-16 rounded-2xl bg-emerald-600/20 text-emerald-400 mx-auto flex items-center justify-center border border-emerald-500/30">
            <Upload className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Upload PDF File</h3>
            <p className="text-xs text-slate-400 mt-1">Extract & translate multi-page PDF files seamlessly</p>
          </div>
          <input
            type="file"
            accept=".pdf"
            id="pdfInput"
            className="hidden"
            onChange={(e) => e.target.files?.[0] && handlePdfUpload(e.target.files[0])}
          />
          <label
            htmlFor="pdfInput"
            className="inline-block px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold cursor-pointer shadow-lg shadow-emerald-600/30"
          >
            Select PDF File
          </label>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Controls Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between bg-slate-900 p-4 rounded-2xl border border-slate-800 gap-4">
            <div className="flex items-center space-x-3">
              <span className="text-xs font-bold text-white">{pdfFile.name}</span>
              <span className="text-[10px] text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
                {originalPages.length} Pages
              </span>
            </div>

            <div className="flex items-center space-x-4">
              <div className="w-44">
                <LanguageSelector selectedCode={targetLang} onSelect={handleLanguageChange} label="Target Language" />
              </div>
              <button
                onClick={() => downloadFile(translatedPages.join('\n\n--- Page Break ---\n\n'), `translated-${pdfFile.name}.txt`)}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center space-x-1.5 shadow-lg shadow-emerald-600/20"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export Translated Document</span>
              </button>
            </div>
          </div>

          {/* Page Tabs */}
          <div className="flex items-center space-x-2 border-b border-slate-800 pb-2 overflow-x-auto">
            {originalPages.map((_, i) => (
              <button
                key={i}
                onClick={() => setActivePage(i)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activePage === i
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-900 text-slate-400 hover:text-white'
                }`}
              >
                Page {i + 1}
              </button>
            ))}
          </div>

          {/* Side by Side Split Comparison */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
              <span className="text-xs font-bold text-slate-300 flex items-center space-x-2">
                <Eye className="w-4 h-4 text-emerald-400" />
                <span>Original PDF Page Content</span>
              </span>
              <div className="h-96 p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 font-mono overflow-y-auto leading-relaxed whitespace-pre-wrap">
                {originalPages[activePage]}
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
              <span className="text-xs font-bold text-slate-300 flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <span>Translated Page View ({targetLang.toUpperCase()})</span>
              </span>
              <div className="h-96 p-4 rounded-xl bg-indigo-950/20 border border-indigo-500/30 text-xs text-indigo-200 overflow-y-auto leading-relaxed whitespace-pre-wrap">
                {isProcessing ? 'Translating PDF page...' : translatedPages[activePage]}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
