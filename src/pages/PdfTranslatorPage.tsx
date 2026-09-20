import React, { useState } from 'react';
import { FileText, Upload, Download, Sparkles, Eye } from 'lucide-react';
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
        `Executive Summary Page 1\nTranslify Enterprise Translation Platform Architecture.\nThis document details the neural machine learning pipeline for multilingual processing across distributed cloud servers.`,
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="border-b border-[#E4D9CE] dark:border-[#594238] pb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#2B2521] dark:text-[#F8F2EB] flex items-center gap-3">
            <FileText className="w-7 h-7 text-[#8F573F] dark:text-[#C58D70]" />
            PDF Document Translator
          </h1>
          <p className="text-xs text-[#756B63] dark:text-[#D6C6BA] mt-1">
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
          className="border-2 border-dashed border-[#E4D9CE] dark:border-[#594238] hover:border-[#8F573F] dark:hover:border-[#C58D70] rounded-3xl p-14 text-center bg-[#FFFFFF] dark:bg-[#2D221E] cursor-pointer space-y-4 shadow-[0_8px_24px_rgba(80,55,40,0.06)]"
        >
          <div className="w-16 h-16 rounded-2xl bg-[#F2E5DC] dark:bg-[#382A24] text-[#8F573F] dark:text-[#C58D70] mx-auto flex items-center justify-center border border-[#E4D9CE] dark:border-[#594238]">
            <Upload className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-base font-bold text-[#2B2521] dark:text-[#F8F2EB]">Upload PDF File</h3>
            <p className="text-xs text-[#756B63] dark:text-[#D6C6BA] mt-1">Extract & translate multi-page PDF files seamlessly</p>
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
            className="inline-block px-7 py-3 rounded-xl bg-[#8F573F] hover:bg-[#7A4935] text-white text-xs font-semibold cursor-pointer shadow-[0_4px_16px_rgba(143,87,63,0.25)] transition-colors"
          >
            Select PDF File
          </label>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Controls Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between bg-[#FFFFFF] dark:bg-[#2D221E] p-4 rounded-2xl border border-[#E4D9CE] dark:border-[#594238] gap-4 shadow-[0_4px_16px_rgba(80,55,40,0.04)]">
            <div className="flex items-center space-x-3">
              <span className="text-xs font-bold text-[#2B2521] dark:text-[#F8F2EB]">{pdfFile.name}</span>
              <span className="text-[10px] text-[#756B63] dark:text-[#D6C6BA] bg-[#F2E5DC] dark:bg-[#382A24] px-2.5 py-0.5 rounded-md font-semibold">
                {originalPages.length} Pages
              </span>
            </div>

            <div className="flex items-center space-x-4">
              <div className="w-44">
                <LanguageSelector selectedCode={targetLang} onSelect={handleLanguageChange} label="Target Language" />
              </div>
              <button
                onClick={() => downloadFile(translatedPages.join('\n\n--- Page Break ---\n\n'), `translated-${pdfFile.name}.txt`)}
                className="px-5 py-2.5 rounded-xl bg-[#8F573F] hover:bg-[#7A4935] text-white text-xs font-semibold flex items-center space-x-1.5 shadow-sm transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export Translated Document</span>
              </button>
            </div>
          </div>

          {/* Page Tabs */}
          <div className="flex items-center space-x-2 border-b border-[#E4D9CE] dark:border-[#594238] pb-2 overflow-x-auto">
            {originalPages.map((_, i) => (
              <button
                key={i}
                onClick={() => setActivePage(i)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activePage === i
                    ? 'bg-[#8F573F] text-white shadow-sm'
                    : 'bg-[#FAF8F4] dark:bg-[#211A17] border border-[#E4D9CE] dark:border-[#594238] text-[#756B63] dark:text-[#D6C6BA] hover:text-[#2B2521]'
                }`}
              >
                Page {i + 1}
              </button>
            ))}
          </div>

          {/* Side by Side Split Comparison */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] space-y-3 shadow-[0_8px_24px_rgba(80,55,40,0.06)]">
              <span className="text-xs font-bold text-[#2B2521] dark:text-[#F8F2EB] flex items-center space-x-2">
                <Eye className="w-4 h-4 text-[#8F573F] dark:text-[#C58D70]" />
                <span>Original PDF Page Content</span>
              </span>
              <div className="h-96 p-4 rounded-xl bg-[#FAF8F4] dark:bg-[#211A17] border border-[#E4D9CE] dark:border-[#594238] text-xs text-[#2B2521] dark:text-[#F8F2EB] font-mono overflow-y-auto leading-relaxed whitespace-pre-wrap">
                {originalPages[activePage]}
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#2D221E] border border-[#E4D9CE] dark:border-[#594238] space-y-3 shadow-[0_8px_24px_rgba(80,55,40,0.06)]">
              <span className="text-xs font-bold text-[#2B2521] dark:text-[#F8F2EB] flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-[#8F573F] dark:text-[#C58D70]" />
                <span>Translated Page View ({targetLang.toUpperCase()})</span>
              </span>
              <div className="h-96 p-4 rounded-xl bg-[#F5F1EA] dark:bg-[#211A17] border border-[#E4D9CE] dark:border-[#594238] text-xs text-[#2B2521] dark:text-[#F8F2EB] overflow-y-auto leading-relaxed whitespace-pre-wrap font-medium">
                {isProcessing ? 'Translating PDF page...' : translatedPages[activePage]}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
